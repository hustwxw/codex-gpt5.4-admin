import { message, Tag } from 'antd';
import type { TableColumnsType } from 'antd';
import BaseCrud, { type CrudFieldSchema } from '@/components/BaseCrud';
import { useAppIntl } from '@/locales';

type UserRole = 'admin' | 'editor' | 'auditor';
type UserStatus = 'enabled' | 'disabled';

interface UserRecord {
  id: string;
  name: string;
  account: string;
  role: UserRole;
  email: string;
  department: string;
  status: UserStatus;
  updatedAt: string;
}

interface UserSearchValues {
  keyword?: string;
  role?: UserRole;
  status?: UserStatus;
}

interface UserFormValues {
  name: string;
  account: string;
  role: UserRole;
  email: string;
  department: string;
  status: UserStatus;
}

const roleValues: UserRole[] = ['admin', 'editor', 'auditor'];
const statusValues: UserStatus[] = ['enabled', 'disabled'];
const departmentKeys = ['page.users.department.platform', 'page.users.department.operation', 'page.users.department.risk'] as const;
const seedNames = [
  'Alex Chen',
  'Mia Wang',
  'Noah Li',
  'Luna Zhang',
  'Ethan Xu',
  'Ivy Sun',
  'Owen Guo',
  'Sophie Lin',
  'Aiden Zhou',
  'Grace Hu',
];

const wait = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms));

const createInitialUsers = () =>
  Array.from({ length: 180 }, (_, index) => {
    const role = roleValues[index % roleValues.length];
    const status = statusValues[index % statusValues.length];
    const baseName = seedNames[index % seedNames.length];

    return {
      id: String(index + 1),
      name: `${baseName} ${index + 1}`,
      account: `user${String(index + 1).padStart(3, '0')}`,
      role,
      email: `user${String(index + 1).padStart(3, '0')}@frame.dev`,
      department: departmentKeys[index % departmentKeys.length],
      status,
      updatedAt: `2026-04-${String((index % 28) + 1).padStart(2, '0')} 09:${String(index % 60).padStart(2, '0')}`,
    } satisfies UserRecord;
  });

let mockUsers: UserRecord[] = createInitialUsers();

const UserPage = () => {
  const { t } = useAppIntl();

  const roleOptions = roleValues.map((value) => ({
    value,
    label: t(`page.users.role.${value}`),
  }));

  const statusOptions = statusValues.map((value) => ({
    value,
    label: t(`common.status.${value}`),
  }));

  const departmentOptions = departmentKeys.map((value) => ({
    value,
    label: t(value),
  }));

  const searchFields: CrudFieldSchema[] = [
    {
      name: 'keyword',
      label: t('common.fields.keyword'),
      placeholder: t('page.users.keywordPlaceholder'),
      span: 10,
    },
    {
      name: 'role',
      label: t('common.fields.role'),
      type: 'select',
      placeholder: t('page.users.rolePlaceholder'),
      options: roleOptions,
      span: 7,
    },
    {
      name: 'status',
      label: t('common.fields.status'),
      type: 'select',
      placeholder: t('page.users.statusPlaceholder'),
      options: statusOptions,
      span: 7,
    },
  ];

  const formFields: CrudFieldSchema[] = [
    {
      name: 'name',
      label: t('common.fields.name'),
      rules: [{ required: true, message: t('page.users.validation.name') }],
    },
    {
      name: 'account',
      label: t('common.fields.account'),
      rules: [{ required: true, message: t('page.users.validation.account') }],
    },
    {
      name: 'role',
      label: t('common.fields.role'),
      type: 'select',
      options: roleOptions,
      rules: [{ required: true, message: t('page.users.validation.role') }],
    },
    {
      name: 'status',
      label: t('common.fields.status'),
      type: 'select',
      options: statusOptions,
      rules: [{ required: true, message: t('page.users.validation.status') }],
    },
    {
      name: 'email',
      label: t('common.fields.email'),
      rules: [{ required: true, message: t('page.users.validation.email') }],
      span: 24,
    },
    {
      name: 'department',
      label: t('common.fields.department'),
      type: 'select',
      options: departmentOptions,
      rules: [{ required: true, message: t('page.users.validation.department') }],
      span: 24,
    },
  ];

  const columns: TableColumnsType<UserRecord> = [
    {
      title: t('common.fields.name'),
      dataIndex: 'name',
      width: 180,
    },
    {
      title: t('common.fields.account'),
      dataIndex: 'account',
      width: 150,
    },
    {
      title: t('common.fields.role'),
      dataIndex: 'role',
      width: 140,
      render: (value: UserRole) => <Tag color="blue">{t(`page.users.role.${value}`)}</Tag>,
    },
    {
      title: t('common.fields.email'),
      dataIndex: 'email',
      width: 220,
    },
    {
      title: t('common.fields.department'),
      dataIndex: 'department',
      width: 180,
      render: (value: string) => t(value),
    },
    {
      title: t('common.fields.status'),
      dataIndex: 'status',
      width: 120,
      render: (value: UserStatus) => (
        <Tag color={value === 'enabled' ? 'success' : 'default'}>{t(`common.status.${value}`)}</Tag>
      ),
    },
    {
      title: t('common.fields.updatedAt'),
      dataIndex: 'updatedAt',
      width: 180,
    },
  ];

  const fetchData = async (params: Partial<UserSearchValues>) => {
    await wait(180);
    const keyword = params.keyword?.trim().toLowerCase();

    return {
      data: mockUsers.filter((item) => {
        const matchesKeyword =
          !keyword ||
          item.name.toLowerCase().includes(keyword) ||
          item.account.toLowerCase().includes(keyword) ||
          item.email.toLowerCase().includes(keyword);
        const matchesRole = !params.role || item.role === params.role;
        const matchesStatus = !params.status || item.status === params.status;

        return matchesKeyword && matchesRole && matchesStatus;
      }),
    };
  };

  const onCreate = async (values: UserFormValues) => {
    await wait(180);
    mockUsers = [
      {
        id: String(Date.now()),
        ...values,
        updatedAt: '2026-04-13 10:30',
      },
      ...mockUsers,
    ];
  };

  const onUpdate = async (record: UserRecord, values: UserFormValues) => {
    await wait(180);
    mockUsers = mockUsers.map((item) =>
      item.id === record.id
        ? {
            ...item,
            ...values,
            updatedAt: '2026-04-13 10:30',
          }
        : item,
    );
  };

  const onDelete = async (record: UserRecord) => {
    await wait(120);
    mockUsers = mockUsers.filter((item) => item.id !== record.id);
  };

  return (
    <BaseCrud<UserRecord, UserSearchValues, UserFormValues>
      title={t('page.users.title')}
      searchTitle={t('page.users.searchTitle')}
      tableTitle={t('page.users.tableTitle')}
      rowKey="id"
      columns={columns}
      searchFields={searchFields}
      formFields={formFields}
      initialFormValues={{
        role: 'editor',
        status: 'enabled',
        department: 'page.users.department.platform',
      }}
      createButtonLabel={t('page.users.create')}
      getModalTitle={(mode) => (mode === 'create' ? t('page.users.modalCreateTitle') : t('page.users.modalEditTitle'))}
      toolbarActions={[
        {
          key: 'sync',
          label: t('page.users.sync'),
          onClick: async () => {
            await wait(120);
            message.success(t('page.users.syncSuccess'));
          },
        },
      ]}
      fetchData={fetchData}
      onCreate={onCreate}
      onUpdate={onUpdate}
      onDelete={onDelete}
      mapRecordToFormValues={(record) => ({
        name: record.name,
        account: record.account,
        role: record.role,
        email: record.email,
        department: record.department,
        status: record.status,
      })}
      tableProps={{
        sticky: true,
      }}
    />
  );
};

export default UserPage;
