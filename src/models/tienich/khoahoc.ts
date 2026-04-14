import useInitModel from '@/hooks/useInitModel';

export default () => {
  const objInit = useInitModel<Course.IRecord>('khoa-hoc');

  return {
    ...objInit,
  };
};
