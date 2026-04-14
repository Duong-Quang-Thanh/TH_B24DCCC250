import { Request, Response } from 'express';

// Mock data
let courses: Course.IRecord[] = [
  {
    _id: '1',
    ten: 'React Advanced',
    maGiangVien: '1',
    giangVien: { _id: '1', name: 'TS. Nguyễn Văn A', email: 'nguyen.a@uni.edu' },
    soLuongHocVien: 25,
    moTa: '<p>Khóa học nâng cao về React và các công cụ liên quan</p>',
    trangThai: 'ACTIVE',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
  },
  {
    _id: '2',
    ten: 'TypeScript Fundamentals',
    maGiangVien: '2',
    giangVien: { _id: '2', name: 'ThS. Trần Thị B', email: 'tran.b@uni.edu' },
    soLuongHocVien: 18,
    moTa: '<p>Giới thiệu các khái niệm cơ bản về TypeScript</p>',
    trangThai: 'ACTIVE',
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10'),
  },
  {
    _id: '3',
    ten: 'Node.js Full Course',
    maGiangVien: '3',
    giangVien: { _id: '3', name: 'TS. Lê Văn C', email: 'le.c@uni.edu' },
    soLuongHocVien: 0,
    moTa: '<p>Khóa học toàn diện về Node.js backend development</p>',
    trangThai: 'PAUSED',
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-05'),
  },
  {
    _id: '4',
    ten: 'JavaScript ES6+',
    maGiangVien: '4',
    giangVien: { _id: '4', name: 'PGS. Hoàng Thị D', email: 'hoang.d@uni.edu' },
    soLuongHocVien: 0,
    moTa: '<p>Tìm hiểu các tính năng mới trong JavaScript ES6 và các phiên bản sau</p>',
    trangThai: 'INACTIVE',
    createdAt: new Date('2023-12-20'),
    updatedAt: new Date('2024-01-01'),
  },
];

const waitTime = (time: number = 100) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(true);
    }, time);
  });
};

/**
 * Filter courses based on conditions
 */
function filterCourses(
  courses: Course.IRecord[],
  condition?: Record<string, any>,
  filters?: Array<{ field: string; operator: string; value: any }>
): Course.IRecord[] {
  let result = [...courses];

  // Apply condition filters
  if (condition) {
    if (condition.ten) {
      result = result.filter((c) =>
        c.ten.toLowerCase().includes(condition.ten.toLowerCase())
      );
    }
    if (condition.maGiangVien) {
      result = result.filter((c) => c.maGiangVien === condition.maGiangVien);
    }
    if (condition.trangThai) {
      result = result.filter((c) => c.trangThai === condition.trangThai);
    }
  }

  // Apply additional filters
  if (filters && filters.length > 0) {
    filters.forEach((filter) => {
      const { field, operator, value } = filter;
      result = result.filter((c) => {
        const fieldValue = (c as any)[field];
        switch (operator) {
          case 'eq':
            return fieldValue === value;
          case 'ne':
            return fieldValue !== value;
          case 'gt':
            return fieldValue > value;
          case 'gte':
            return fieldValue >= value;
          case 'lt':
            return fieldValue < value;
          case 'lte':
            return fieldValue <= value;
          case 'contains':
            return String(fieldValue)
              .toLowerCase()
              .includes(String(value).toLowerCase());
          default:
            return true;
        }
      });
    });
  }

  return result;
}

/**
 * Sort courses
 */
function sortCourses(
  courses: Course.IRecord[],
  sort?: Record<string, 1 | -1>
): Course.IRecord[] {
  if (!sort || Object.keys(sort).length === 0) {
    return courses;
  }

  const sortKeys = Object.keys(sort);
  return courses.sort((a, b) => {
    for (const key of sortKeys) {
      const order = sort[key];
      const aVal = (a as any)[key];
      const bVal = (b as any)[key];

      if (aVal < bVal) return order === 1 ? -1 : 1;
      if (aVal > bVal) return order === 1 ? 1 : -1;
    }
    return 0;
  });
}

export default {
  // Get paginated courses
  'POST /api/khoa-hoc/page': async (req: Request, res: Response) => {
    await waitTime(300);
    const { page = 1, limit = 10, condition = {}, sort, filters } = req.body;

    let filtered = filterCourses(courses, condition, filters);
    let sorted = sortCourses(filtered, sort);

    const total = sorted.length;
    const start = (page - 1) * limit;
    const end = start + limit;
    const result = sorted.slice(start, end);

    res.send({
      data: {
        result,
        total,
      },
      success: true,
    });
  },

  // Get all courses
  'POST /api/khoa-hoc/all': async (req: Request, res: Response) => {
    await waitTime(200);
    const { condition = {}, sort, filters } = req.body;

    let filtered = filterCourses(courses, condition, filters);
    let sorted = sortCourses(filtered, sort);

    res.send({
      data: sorted,
      success: true,
    });
  },

  // Get course by ID
  'GET /api/khoa-hoc/:id': async (req: Request, res: Response) => {
    await waitTime(200);
    const { id } = req.params;
    const course = courses.find((c) => c._id === id);

    if (!course) {
      res.status(404).send({
        message: 'Khóa học không tìm thấy',
        success: false,
      });
      return;
    }

    res.send({
      data: course,
      success: true,
    });
  },

  // Get one course by condition
  'POST /api/khoa-hoc/one': async (req: Request, res: Response) => {
    await waitTime(200);
    const { condition = {} } = req.body;

    const course = courses.find((c) => {
      for (const key in condition) {
        if ((c as any)[key] !== condition[key]) {
          return false;
        }
      }
      return true;
    });

    res.send({
      data: course || null,
      success: true,
    });
  },

  // Create new course
  'POST /api/khoa-hoc': (req: Request, res: Response) => {
    const { ten, maGiangVien, soLuongHocVien, moTa, trangThai } = req.body;

    // Validate required fields
    if (!ten || !maGiangVien) {
      res.status(400).send({
        message: 'Tên khóa học và giảng viên là bắt buộc',
        success: false,
      });
      return;
    }

    // Check duplicate course name
    if (courses.some((c) => c.ten === ten)) {
      res.status(400).send({
        message: 'Tên khóa học đã tồn tại',
        success: false,
      });
      return;
    }

    const newCourse: Course.IRecord = {
      _id: String(Math.max(...courses.map((c) => parseInt(c._id)), 0) + 1),
      ten,
      maGiangVien,
      soLuongHocVien: soLuongHocVien || 0,
      moTa: moTa || '',
      trangThai: (trangThai as Course.CourseStatus) || 'ACTIVE',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Populate lecturer info based on ID
    const lecturerMap: Record<string, Course.Lecturer> = {
      '1': { _id: '1', name: 'TS. Nguyễn Văn A', email: 'nguyen.a@uni.edu' },
      '2': { _id: '2', name: 'ThS. Trần Thị B', email: 'tran.b@uni.edu' },
      '3': { _id: '3', name: 'TS. Lê Văn C', email: 'le.c@uni.edu' },
      '4': { _id: '4', name: 'PGS. Hoàng Thị D', email: 'hoang.d@uni.edu' },
    };
    newCourse.giangVien = lecturerMap[maGiangVien];

    courses.push(newCourse);

    res.status(201).send({
      data: newCourse,
      success: true,
      message: 'Thêm mới khóa học thành công',
    });
  },

  // Update course
  'PUT /api/khoa-hoc/:id': (req: Request, res: Response) => {
    const { id } = req.params;
    const { ten, maGiangVien, soLuongHocVien, moTa, trangThai } = req.body;

    const courseIndex = courses.findIndex((c) => c._id === id);
    if (courseIndex === -1) {
      res.status(404).send({
        message: 'Khóa học không tìm thấy',
        success: false,
      });
      return;
    }

    // Check duplicate name (excluding current course)
    if (ten && courses.some((c) => c.ten === ten && c._id !== id)) {
      res.status(400).send({
        message: 'Tên khóa học đã tồn tại',
        success: false,
      });
      return;
    }

    const existingCourse = courses[courseIndex];
    const updatedCourse: Course.IRecord = {
      ...existingCourse,
      ten: ten || existingCourse.ten,
      maGiangVien: maGiangVien || existingCourse.maGiangVien,
      soLuongHocVien: soLuongHocVien !== undefined ? soLuongHocVien : existingCourse.soLuongHocVien,
      moTa: moTa !== undefined ? moTa : existingCourse.moTa,
      trangThai: (trangThai as Course.CourseStatus) || existingCourse.trangThai,
      updatedAt: new Date(),
    };

    // Update lecturer info
    const lecturerMap: Record<string, Course.Lecturer> = {
      '1': { _id: '1', name: 'TS. Nguyễn Văn A', email: 'nguyen.a@uni.edu' },
      '2': { _id: '2', name: 'ThS. Trần Thị B', email: 'tran.b@uni.edu' },
      '3': { _id: '3', name: 'TS. Lê Văn C', email: 'le.c@uni.edu' },
      '4': { _id: '4', name: 'PGS. Hoàng Thị D', email: 'hoang.d@uni.edu' },
    };
    updatedCourse.giangVien = lecturerMap[updatedCourse.maGiangVien];

    courses[courseIndex] = updatedCourse;

    res.send({
      data: updatedCourse,
      success: true,
      message: 'Cập nhật khóa học thành công',
    });
  },

  // Delete course
  'DELETE /api/khoa-hoc/:id': (req: Request, res: Response) => {
    const { id } = req.params;

    const courseIndex = courses.findIndex((c) => c._id === id);
    if (courseIndex === -1) {
      res.status(404).send({
        message: 'Khóa học không tìm thấy',
        success: false,
      });
      return;
    }

    const course = courses[courseIndex];

    // Check if course has students
    if (course.soLuongHocVien > 0) {
      res.status(400).send({
        message: 'Không được xóa khóa học có học viên',
        success: false,
      });
      return;
    }

    courses.splice(courseIndex, 1);

    res.send({
      data: null,
      success: true,
      message: 'Xóa khóa học thành công',
    });
  },

  // Delete multiple courses
  'POST /api/khoa-hoc/delete-many': (req: Request, res: Response) => {
    const { ids } = req.body;

    if (!Array.isArray(ids) || ids.length === 0) {
      res.status(400).send({
        message: 'IDs không hợp lệ',
        success: false,
      });
      return;
    }

    const coursesToDelete = courses.filter((c) => ids.includes(c._id));
    const coursesWithStudents = coursesToDelete.filter((c) => c.soLuongHocVien > 0);

    if (coursesWithStudents.length > 0) {
      res.status(400).send({
        message: `Không được xóa ${coursesWithStudents.length} khóa học có học viên`,
        success: false,
      });
      return;
    }

    courses = courses.filter((c) => !ids.includes(c._id));

    res.send({
      data: null,
      success: true,
      message: `Xóa thành công ${ids.length} khóa học`,
    });
  },
};
