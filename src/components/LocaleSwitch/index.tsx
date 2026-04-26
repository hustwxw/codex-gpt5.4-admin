import { GlobalOutlined } from '@ant-design/icons';
import { Select } from 'antd';
import { localeOptions, useAppIntl } from '@/locales';

interface LocaleSwitchProps {
  size?: 'small' | 'middle' | 'large';
  variant?: 'borderless' | 'filled' | 'outlined';
}

const LocaleSwitch = ({ size = 'middle', variant = 'outlined' }: LocaleSwitchProps) => {
  const { locale, setLocale } = useAppIntl();

  return (
    <Select
      size={size}
      variant={variant}
      value={locale}
      options={localeOptions}
      suffixIcon={<GlobalOutlined />}
      style={{ width: 144 }}
      onChange={(value) => setLocale(value)}
    />
  );
};

export default LocaleSwitch;
