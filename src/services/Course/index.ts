import useInitService from '@/hooks/useInitService';

export const useCourseService = () => {
  return useInitService('khoa-hoc');
};

export default useCourseService;