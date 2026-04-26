import type { ReactNode } from 'react';
import { Button, Card, Col, Empty, Form, Input, Modal, Popconfirm, Row, Select, Space, Table, message } from 'antd';
import type { FormInstance, TableColumnsType, TableProps } from 'antd';
import type { Rule } from 'antd/es/form';
import { useEffect, useRef, useState } from 'react';
import { useAppIntl } from '@/locales';
import styles from './index.module.less';

type CrudFieldType = 'input' | 'select' | 'textarea' | 'password';

type FieldName = string | number | (string | number)[];

type ControlProps = Record<string, unknown>;

export interface CrudOption {
  label: ReactNode;
  value: string | number;
}

export interface CrudFieldSchema {
  name: FieldName;
  label: ReactNode;
  type?: CrudFieldType;
  placeholder?: string;
  options?: CrudOption[];
  rules?: Rule[];
  span?: number;
  props?: ControlProps;
}

interface CrudListResult<TRecord> {
  data: TRecord[];
}

interface CrudToolbarHelpers {
  reload: () => Promise<void>;
  openCreateModal: () => void;
  searchForm: FormInstance;
}

interface CrudRowActionHelpers {
  reload: () => Promise<void>;
}

export interface CrudToolbarAction {
  key: string;
  label: ReactNode;
  type?: 'primary' | 'default' | 'dashed' | 'link' | 'text';
  danger?: boolean;
  onClick: (helpers: CrudToolbarHelpers) => void | Promise<void>;
}

export interface CrudRowAction<TRecord> {
  key: string;
  label: ReactNode;
  danger?: boolean;
  confirmTitle?: ReactNode;
  hidden?: boolean | ((record: TRecord) => boolean);
  onClick: (record: TRecord, helpers: CrudRowActionHelpers) => void | Promise<void>;
}

export interface BaseCrudProps<TRecord extends object, TSearch extends object, TFormValues extends object> {
  title: ReactNode;
  rowKey: TableProps<TRecord>['rowKey'];
  columns: TableColumnsType<TRecord>;
  searchFields: CrudFieldSchema[];
  formFields: CrudFieldSchema[];
  initialSearchValues?: Partial<TSearch>;
  initialFormValues?: Partial<TFormValues>;
  searchTitle?: ReactNode;
  tableTitle?: ReactNode;
  createButtonLabel?: ReactNode;
  queryButtonLabel?: ReactNode;
  resetButtonLabel?: ReactNode;
  emptyText?: ReactNode;
  modalWidth?: number;
  tableHeight?: number;
  tableProps?: Omit<TableProps<TRecord>, 'columns' | 'dataSource' | 'loading' | 'rowKey'>;
  toolbarActions?: CrudToolbarAction[];
  rowActions?: (record: TRecord) => CrudRowAction<TRecord>[];
  fetchData: (params: Partial<TSearch>) => Promise<CrudListResult<TRecord>>;
  onCreate?: (values: TFormValues) => Promise<void>;
  onUpdate?: (record: TRecord, values: TFormValues) => Promise<void>;
  onDelete?: (record: TRecord) => Promise<void>;
  mapRecordToFormValues?: (record: TRecord) => Partial<TFormValues>;
  getModalTitle?: (mode: 'create' | 'edit', record?: TRecord) => ReactNode;
}

const BaseCrud = <TRecord extends object, TSearch extends object, TFormValues extends object>({
  title,
  rowKey,
  columns,
  searchFields,
  formFields,
  initialSearchValues,
  initialFormValues,
  searchTitle,
  tableTitle,
  createButtonLabel,
  queryButtonLabel,
  resetButtonLabel,
  emptyText,
  modalWidth = 720,
  tableHeight = 440,
  tableProps,
  toolbarActions,
  rowActions,
  fetchData,
  onCreate,
  onUpdate,
  onDelete,
  mapRecordToFormValues,
  getModalTitle,
}: BaseCrudProps<TRecord, TSearch, TFormValues>) => {
  const [searchForm] = Form.useForm<TSearch>();
  const [modalForm] = Form.useForm<TFormValues>();
  const [dataSource, setDataSource] = useState<TRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [mode, setMode] = useState<'create' | 'edit'>('create');
  const [editingRecord, setEditingRecord] = useState<TRecord>();
  const searchValuesRef = useRef<Partial<TSearch>>(initialSearchValues ?? {});
  const { t } = useAppIntl();

  const loadData = async (params: Partial<TSearch> = searchValuesRef.current) => {
    setLoading(true);

    try {
      const result = await fetchData(params);
      setDataSource(result.data);
    } catch {
      message.error(t('common.messages.loadFailed'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    searchForm.setFieldsValue(initialSearchValues as TSearch);
    void loadData(initialSearchValues ?? {});
  }, []);

  const openCreateModal = () => {
    setMode('create');
    setEditingRecord(undefined);
    modalForm.resetFields();
    modalForm.setFieldsValue(initialFormValues as TFormValues);
    setModalOpen(true);
  };

  const openEditModal = (record: TRecord) => {
    setMode('edit');
    setEditingRecord(record);
    modalForm.resetFields();
    modalForm.setFieldsValue({ ...(initialFormValues ?? {}), ...(mapRecordToFormValues?.(record) ?? {}) } as TFormValues);
    setModalOpen(true);
  };

  const handleSearch = async () => {
    const values = await searchForm.validateFields();
    searchValuesRef.current = values;
    await loadData(values);
  };

  const handleReset = async () => {
    searchForm.resetFields();
const nextValues = (initialSearchValues ?? {}) as Partial<TSearch>;
    searchForm.setFieldsValue(nextValues as TSearch);
    await loadData(nextValues);
  };

  const handleSubmit = async () => {
    const values = await modalForm.validateFields();
    setSubmitting(true);

    try {
      if (mode === 'create') {
        await onCreate?.(values);
        message.success(t('common.messages.createSuccess'));
      } else if (editingRecord) {
        await onUpdate?.(editingRecord, values);
        message.success(t('common.messages.updateSuccess'));
      }

      setModalOpen(false);
      await loadData();
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (record: TRecord) => {
    await onDelete?.(record);
    message.success(t('common.messages.deleteSuccess'));
    await loadData();
  };

  const renderControl = (field: CrudFieldSchema) => {
    const sharedProps = field.props ?? {};

    if (field.type === 'select') {
      return <Select allowClear options={field.options} placeholder={field.placeholder} {...sharedProps} />;
    }

    if (field.type === 'textarea') {
      return <Input.TextArea placeholder={field.placeholder} rows={4} {...sharedProps} />;
    }

    if (field.type === 'password') {
      return <Input.Password placeholder={field.placeholder} {...sharedProps} />;
    }

    return <Input placeholder={field.placeholder} {...sharedProps} />;
  };

  const actionsColumn: TableColumnsType<TRecord>[number] = {
    title: t('crud.actions'),
    key: 'actions',
    width: 180,
    fixed: 'right',
    render: (_, record) => {
      const customActions =
        rowActions?.(record).filter((action) =>
          typeof action.hidden === 'function' ? !action.hidden(record) : !action.hidden,
        ) ?? [];

      return (
        <Space size={4} wrap>
          {onUpdate ? (
            <Button type="link" onClick={() => openEditModal(record)}>
              {t('common.actions.edit')}
            </Button>
          ) : null}
          {customActions.map((action) => {
            const button = (
              <Button
                key={action.key}
                type="link"
                danger={action.danger}
                onClick={action.confirmTitle ? undefined : () => void action.onClick(record, { reload: () => loadData() })}
              >
                {action.label}
              </Button>
            );

            if (!action.confirmTitle) {
              return button;
            }

            return (
              <Popconfirm
                key={action.key}
                title={action.confirmTitle}
                okText={t('common.actions.confirm')}
                cancelText={t('common.actions.cancel')}
                onConfirm={() => action.onClick(record, { reload: () => loadData() })}
              >
                {button}
              </Popconfirm>
            );
          })}
          {onDelete ? (
            <Popconfirm
              title={t('crud.deleteConfirm')}
              okText={t('common.actions.confirm')}
              cancelText={t('common.actions.cancel')}
              onConfirm={() => handleDelete(record)}
            >
              <Button type="link" danger>
                {t('common.actions.delete')}
              </Button>
            </Popconfirm>
          ) : null}
        </Space>
      );
    },
  };

  const mergedColumns = [...columns, actionsColumn];

  return (
    <div className={styles.shell}>
      <Card variant="borderless" title={searchTitle ?? t('crud.searchTitle')} className={styles.searchCard}>
        <Form form={searchForm} layout="vertical" onFinish={() => void handleSearch()}>
          <Row gutter={[16, 12]}>
            {searchFields.map((field) => (
              <Col key={String(field.name)} xs={24} md={field.span ?? 8}>
                <Form.Item label={field.label} name={field.name}>
                  {renderControl(field)}
                </Form.Item>
              </Col>
            ))}
          </Row>

          <div className={styles.toolbar}>
            <Space wrap>
              <Button type="primary" onClick={() => void handleSearch()}>
                {queryButtonLabel ?? t('common.actions.search')}
              </Button>
              <Button onClick={() => void handleReset()}>{resetButtonLabel ?? t('common.actions.reset')}</Button>
              {onCreate ? (
                <Button type="primary" ghost onClick={openCreateModal}>
                  {createButtonLabel ?? t('common.actions.create')}
                </Button>
              ) : null}
              {toolbarActions?.map((action) => (
                <Button
                  key={action.key}
                  type={action.type}
                  danger={action.danger}
                  onClick={() => void action.onClick({ reload: () => loadData(), openCreateModal, searchForm })}
                >
                  {action.label}
                </Button>
              ))}
            </Space>
          </div>
        </Form>
      </Card>

      <Card variant="borderless" title={tableTitle ?? title} className={styles.tableCard}>
        <Table
          virtual
          rowKey={rowKey}
          loading={loading}
          columns={mergedColumns}
          dataSource={dataSource}
          pagination={false}
          scroll={{ x: 'max-content', y: tableHeight }}
          locale={{
            emptyText: emptyText ?? <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={t('crud.noData')} />,
          }}
          {...tableProps}
        />
      </Card>

      <Modal
        open={modalOpen}
        width={modalWidth}
        confirmLoading={submitting}
        title={
          getModalTitle?.(mode, editingRecord) ??
          (mode === 'create' ? t('crud.modal.createTitle') : t('crud.modal.editTitle'))
        }
        onOk={() => void handleSubmit()}
        onCancel={() => setModalOpen(false)}
        destroyOnHidden
      >
        <Form form={modalForm} layout="vertical" initialValues={initialFormValues}>
          <Row gutter={[16, 12]}>
            {formFields.map((field) => (
              <Col key={String(field.name)} xs={24} md={field.span ?? 12}>
                <Form.Item label={field.label} name={field.name} rules={field.rules}>
                  {renderControl(field)}
                </Form.Item>
              </Col>
            ))}
          </Row>
        </Form>
      </Modal>
    </div>
  );
};

export default BaseCrud;
