/**
 * @file questions.ts
 * @description Ngân hàng câu hỏi cho trò chơi "Mở khóa quy luật số", phân theo mức dễ / vừa / khó.
 * Hỗ trợ nhiều dạng câu hỏi: chọn 1 đáp án, nhiều đáp án, đúng/sai, điền đáp án ngắn.
 */

/**
 * @description Mức độ khó của câu hỏi.
 */
export type QuestionDifficulty = 'easy' | 'medium' | 'hard'

/**
 * @description Kiểu câu hỏi.
 * - single: trắc nghiệm 1 đáp án đúng.
 * - multiple: trắc nghiệm nhiều đáp án đúng.
 * - boolean: Đúng / Sai (1 mệnh đề).
 * - shortText: điền đáp án ngắn (chuỗi / số / mẫu ký hiệu).
 */
export type QuestionKind = 'single' | 'multiple' | 'boolean' | 'shortText'

/**
 * @description Cấu trúc một lựa chọn trả lời.
 */
export interface QuestionOption {
  /** Nhãn lựa chọn, thường là A, B, C, D. */
  id: 'A' | 'B' | 'C' | 'D'
  /** Nội dung hiển thị của lựa chọn. */
  text: string
}

/**
 * @description Cấu trúc dữ liệu một câu hỏi trắc nghiệm.
 */
export interface Question {
  /** Mã định danh duy nhất cho câu hỏi. */
  id: string
  /** Nội dung câu hỏi. */
  text: string
  /** Danh sách lựa chọn (nếu là dạng chọn đáp án). */
  options: QuestionOption[]
  /** ID lựa chọn đúng (dùng cho dạng single hoặc mặc định cho multiple). */
  correctOptionId: QuestionOption['id']
  /** Mức độ khó của câu hỏi. */
  difficulty: QuestionDifficulty
  /** Ghi chú nguồn hoặc số câu trong tài liệu gốc (nếu cần). */
  source?: string
  /**
   * Kiểu câu hỏi:
   * - Nếu không khai báo, mặc định là 'single' cho dữ liệu cũ.
   */
  kind?: QuestionKind
  /**
   * Danh sách các đáp án đúng (dùng cho dạng multiple).
   * Nếu không có, sẽ rơi về correctOptionId.
   */
  correctOptionIds?: QuestionOption['id'][]
  /**
   * Đáp án đúng cho câu hỏi Đúng / Sai (boolean).
   */
  correctBoolean?: boolean
  /**
   * Các đáp án văn bản chấp nhận cho dạng shortText (điền đáp án).
   */
  shortAnswers?: string[]
  /**
   * Lời giải thích vì sao đáp án đúng (nếu có, sẽ hiện khi bấm "Xem giải thích").
   */
  explanation?: string
}

/**
 * @description Các câu hỏi mức dễ (1 điểm mỗi câu trong đề riêng; 1–3 điểm trong đề hỗn hợp).
 * Dựa trên "BỘ 100 CÂU HỎI QUY LUẬT DÃY SỐ LỚP 4 - MỨC ĐỘ DỄ".
 */
export const easyQuestions: Question[] = [
  // DẠNG 1: CHỌN 1 ĐÁP ÁN ĐÚNG (Câu 1 - 15)
  {
    id: 'easy-1',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 1',
    text: 'Tìm số tiếp theo của dãy số sau: 2, 4, 6, 8, ...',
    options: [
      { id: 'A', text: '9' },
      { id: 'B', text: '10' },
      { id: 'C', text: '11' },
      { id: 'D', text: '12' },
    ],
    correctOptionId: 'B',
    kind: 'single',
    explanation:
      'Đây là dãy các số chẵn liên tiếp, số đứng sau bằng số đứng trước cộng 2. Ta có 8 + 2 = 10.',
  },
  {
    id: 'easy-2',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 2',
    text: 'Số thích hợp điền vào chỗ chấm trong dãy: 5, 10, 15, ..., 25 là:',
    options: [
      { id: 'A', text: '16' },
      { id: 'B', text: '18' },
      { id: 'C', text: '20' },
      { id: 'D', text: '22' },
    ],
    correctOptionId: 'C',
    kind: 'single',
    explanation:
      'Quy luật đếm cách 5 đơn vị (cộng 5). Ta có 15 + 5 = 20.',
  },
  {
    id: 'easy-3',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 3',
    text: 'Tìm số hạng thứ 5 của dãy số: 100, 90, 80, 70, ...',
    options: [
      { id: 'A', text: '60' },
      { id: 'B', text: '50' },
      { id: 'C', text: '65' },
      { id: 'D', text: '75' },
    ],
    correctOptionId: 'A',
    kind: 'single',
    explanation:
      'Dãy số giảm dần 10 đơn vị mỗi bước. Số thứ 5 là 70 - 10 = 60.',
  },
  {
    id: 'easy-4',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 4',
    text: 'Số tiếp theo của dãy số: 1, 4, 7, 10, 13, ... là:',
    options: [
      { id: 'A', text: '14' },
      { id: 'B', text: '15' },
      { id: 'C', text: '16' },
      { id: 'D', text: '17' },
    ],
    correctOptionId: 'C',
    kind: 'single',
    explanation:
      'Quy luật: số sau bằng số trước cộng 3. Ta có 13 + 3 = 16.',
  },
  {
    id: 'easy-5',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 5',
    text: 'Tìm số còn thiếu: 3, 6, 9, 12, ..., 18',
    options: [
      { id: 'A', text: '14' },
      { id: 'B', text: '15' },
      { id: 'C', text: '16' },
      { id: 'D', text: '17' },
    ],
    correctOptionId: 'B',
    kind: 'single',
    explanation:
      'Dãy số tăng dần 3 đơn vị (bảng nhân 3). Ta có 12 + 3 = 15.',
  },
  {
    id: 'easy-6',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 6',
    text: 'Số hạng tiếp theo của dãy: 2, 4, 8, 16, ... là:',
    options: [
      { id: 'A', text: '20' },
      { id: 'B', text: '24' },
      { id: 'C', text: '30' },
      { id: 'D', text: '32' },
    ],
    correctOptionId: 'D',
    kind: 'single',
    explanation:
      'Quy luật: số sau gấp đôi số trước (nhân 2). Ta có 16 × 2 = 32.',
  },
  {
    id: 'easy-7',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 7',
    text: 'Tìm số đứng đầu của dãy số giảm dần: ..., 40, 35, 30, 25',
    options: [
      { id: 'A', text: '45' },
      { id: 'B', text: '50' },
      { id: 'C', text: '42' },
      { id: 'D', text: '55' },
    ],
    correctOptionId: 'A',
    kind: 'single',
    explanation:
      'Dãy giảm dần 5 đơn vị từ trái sang phải, nên số đầu tiên lớn hơn 40 là 40 + 5 = 45.',
  },
  {
    id: 'easy-8',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 8',
    text: 'Số thích hợp điền vào chỗ chấm: 11, 22, 33, ..., 55',
    options: [
      { id: 'A', text: '40' },
      { id: 'B', text: '44' },
      { id: 'C', text: '45' },
      { id: 'D', text: '48' },
    ],
    correctOptionId: 'B',
    kind: 'single',
    explanation:
      'Quy luật cộng thêm 11 đơn vị. Ta có 33 + 11 = 44.',
  },
  {
    id: 'easy-9',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 9',
    text: 'Cho dãy số: 80, 40, 20, 10, ... Số tiếp theo là:',
    options: [
      { id: 'A', text: '0' },
      { id: 'B', text: '2' },
      { id: 'C', text: '5' },
      { id: 'D', text: '8' },
    ],
    correctOptionId: 'C',
    kind: 'single',
    explanation:
      'Quy luật: số đứng sau bằng số đứng trước chia cho 2. Ta có 10 : 2 = 5.',
  },
  {
    id: 'easy-10',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 10',
    text: 'Tìm số hạng thứ 6 của dãy số: 10, 12, 14, 16, 18, ...',
    options: [
      { id: 'A', text: '19' },
      { id: 'B', text: '20' },
      { id: 'C', text: '22' },
      { id: 'D', text: '24' },
    ],
    correctOptionId: 'B',
    kind: 'single',
    explanation:
      'Dãy tăng dần 2 đơn vị. Số thứ 6 là 18 + 2 = 20.',
  },
  {
    id: 'easy-11',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 11',
    text: 'Số tiếp theo của dãy: 100, 200, 300, 400, ... là:',
    options: [
      { id: 'A', text: '450' },
      { id: 'B', text: '500' },
      { id: 'C', text: '600' },
      { id: 'D', text: '1000' },
    ],
    correctOptionId: 'B',
    kind: 'single',
    explanation:
      'Dãy các số tròn trăm tăng dần 100 đơn vị. Số tiếp theo là 400 + 100 = 500.',
  },
  {
    id: 'easy-12',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 12',
    text: 'Tìm số thích hợp: 95, 90, 85, 80, ...',
    options: [
      { id: 'A', text: '70' },
      { id: 'B', text: '75' },
      { id: 'C', text: '78' },
      { id: 'D', text: '85' },
    ],
    correctOptionId: 'B',
    kind: 'single',
    explanation:
      'Dãy số giảm dần 5 đơn vị. Ta có 80 - 5 = 75.',
  },
  {
    id: 'easy-13',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 13',
    text: 'Số nào tiếp theo trong dãy: 1, 3, 9, 27, ...',
    options: [
      { id: 'A', text: '36' },
      { id: 'B', text: '54' },
      { id: 'C', text: '81' },
      { id: 'D', text: '90' },
    ],
    correctOptionId: 'C',
    kind: 'single',
    explanation:
      'Quy luật: số sau bằng số trước nhân với 3. Ta có 27 × 3 = 81.',
  },
  {
    id: 'easy-14',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 14',
    text: 'Cho dãy số: 1, 1, 2, 3, 5, 8, ... Số tiếp theo là:',
    options: [
      { id: 'A', text: '10' },
      { id: 'B', text: '11' },
      { id: 'C', text: '12' },
      { id: 'D', text: '13' },
    ],
    correctOptionId: 'D',
    kind: 'single',
    explanation:
      'Quy luật Fibonacci: số sau bằng tổng hai số liền trước. Ta có 5 + 8 = 13.',
  },
  {
    id: 'easy-15',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 15',
    text: 'Tìm số còn thiếu: 50, 46, 42, ..., 34',
    options: [
      { id: 'A', text: '38' },
      { id: 'B', text: '39' },
      { id: 'C', text: '40' },
      { id: 'D', text: '36' },
    ],
    correctOptionId: 'A',
    kind: 'single',
    explanation:
      'Dãy số giảm dần 4 đơn vị. Ta có 42 - 4 = 38.',
  },

  // DẠNG 2: CHỌN 1 ĐÁP ÁN SAI / KHÔNG THUỘC (Câu 16 - 27)
  {
    id: 'easy-16',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 16',
    text: 'Cho dãy số: 1, 3, 5, 7, 9, ... Nhận xét nào sau đây là SAI?',
    options: [
      { id: 'A', text: 'Đây là dãy các số lẻ liên tiếp.' },
      { id: 'B', text: 'Số sau hơn số trước 2 đơn vị.' },
      { id: 'C', text: 'Số tiếp theo của dãy là 10.' },
      { id: 'D', text: 'Các số trong dãy đều không chia hết cho 2.' },
    ],
    correctOptionId: 'C',
    kind: 'single',
    explanation:
      'Số tiếp theo của dãy phải là 9 + 2 = 11, không phải 10.',
  },
  {
    id: 'easy-17',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 17',
    text: 'Trong các số sau, số nào KHÔNG thuộc dãy số: 3, 6, 9, 12, 15, ...?',
    options: [
      { id: 'A', text: '18' },
      { id: 'B', text: '21' },
      { id: 'C', text: '25' },
      { id: 'D', text: '30' },
    ],
    correctOptionId: 'C',
    kind: 'single',
    explanation:
      'Quy luật là các số chia hết cho 3. Số 25 không chia hết cho 3 nên không thuộc dãy.',
  },
  {
    id: 'easy-18',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 18',
    text: 'Cho dãy số: 10, 20, 30, 40, 50. Khẳng định nào sau đây SAI?',
    options: [
      { id: 'A', text: 'Dãy số có 5 số hạng.' },
      { id: 'B', text: 'Số đầu tiên là 10, số cuối cùng là 50.' },
      { id: 'C', text: 'Khoảng cách giữa hai số liền kề là 10.' },
      { id: 'D', text: 'Tổng của số đầu và số cuối là 50.' },
    ],
    correctOptionId: 'D',
    kind: 'single',
    explanation:
      'Tổng số đầu và số cuối là 10 + 50 = 60, không phải 50.',
  },
  {
    id: 'easy-19',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 19',
    text: 'Số nào KHÔNG thuộc dãy số: 4, 8, 12, 16, 20, ...?',
    options: [
      { id: 'A', text: '24' },
      { id: 'B', text: '28' },
      { id: 'C', text: '30' },
      { id: 'D', text: '32' },
    ],
    correctOptionId: 'C',
    kind: 'single',
    explanation:
      'Các số trong dãy đều chia hết cho 4 (cộng 4). Số 30 không chia hết cho 4.',
  },
  {
    id: 'easy-20',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 20',
    text: 'Cho dãy số giảm dần: 60, 54, 48, 42, ... Phát biểu nào SAI?',
    options: [
      { id: 'A', text: 'Dãy giảm dần 6 đơn vị.' },
      { id: 'B', text: 'Số tiếp theo là 36.' },
      { id: 'C', text: 'Số hạng thứ 6 của dãy là 30.' },
      { id: 'D', text: 'Dãy số này có chứa số 35.' },
    ],
    correctOptionId: 'D',
    kind: 'single',
    explanation:
      'Các số tiếp theo là 36, 30, 24... nên không có số 35.',
  },
  {
    id: 'easy-21',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 21',
    text: 'Trong dãy số: 5, 15, 25, 35, 45, ... điều nào sau đây SAI?',
    options: [
      { id: 'A', text: 'Các số đều có tận cùng là chữ số 5.' },
      { id: 'B', text: 'Số sau hơn số trước 10 đơn vị.' },
      { id: 'C', text: 'Số hạng thứ 6 là 50.' },
      { id: 'D', text: 'Đây là dãy các số lẻ.' },
    ],
    correctOptionId: 'C',
    kind: 'single',
    explanation:
      'Số hạng thứ 6 phải là 45 + 10 = 55.',
  },
  {
    id: 'easy-22',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 22',
    text: 'Số nào viết SAI quy luật trong dãy số sau: 2, 4, 6, 9, 10, 12?',
    options: [
      { id: 'A', text: '4' },
      { id: 'B', text: '6' },
      { id: 'C', text: '9' },
      { id: 'D', text: '10' },
    ],
    correctOptionId: 'C',
    kind: 'single',
    explanation:
      'Dãy số chẵn cộng 2 phải là 2, 4, 6, 8, 10, 12. Số 9 bị sai (đúng là 8).',
  },
  {
    id: 'easy-23',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 23',
    text: 'Tìm số viết SAI quy luật trong dãy: 10, 20, 35, 40, 50.',
    options: [
      { id: 'A', text: '20' },
      { id: 'B', text: '35' },
      { id: 'C', text: '40' },
      { id: 'D', text: '50' },
    ],
    correctOptionId: 'B',
    kind: 'single',
    explanation:
      'Dãy tròn chục cộng 10, số 35 phải là 30 mới đúng quy luật.',
  },
  {
    id: 'easy-24',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 24',
    text: 'Cho dãy số: 1, 2, 4, 8, 16, ... Nhận định nào SAI?',
    options: [
      { id: 'A', text: 'Số sau gấp đôi số trước.' },
      { id: 'B', text: 'Số tiếp theo là 32.' },
      { id: 'C', text: 'Tất cả các số trong dãy đều là số chẵn.' },
      { id: 'D', text: 'Số hạng thứ 4 của dãy là 8.' },
    ],
    correctOptionId: 'C',
    kind: 'single',
    explanation:
      'Số đầu tiên là 1 là số lẻ, nên khẳng định tất cả đều là số chẵn là sai.',
  },
  {
    id: 'easy-25',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 25',
    text: 'Số nào KHÔNG nằm trong dãy: 7, 14, 21, 28, 35, ...?',
    options: [
      { id: 'A', text: '42' },
      { id: 'B', text: '49' },
      { id: 'C', text: '54' },
      { id: 'D', text: '56' },
    ],
    correctOptionId: 'C',
    kind: 'single',
    explanation:
      'Dãy là bảng nhân 7 (cộng 7). Các số tiếp theo là 42, 49, 56. Số 54 không chia hết cho 7.',
  },
  {
    id: 'easy-26',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 26',
    text: 'Cho dãy số: 99, 88, 77, 66, ... Khẳng định nào SAI?',
    options: [
      { id: 'A', text: 'Dãy giảm dần 11 đơn vị.' },
      { id: 'B', text: 'Số tiếp theo là 55.' },
      { id: 'C', text: 'Số hạng thứ 5 là 55.' },
      { id: 'D', text: 'Số 40 thuộc dãy số này.' },
    ],
    correctOptionId: 'D',
    kind: 'single',
    explanation:
      'Các số tiếp theo là 55, 44, 33... nên 40 không thuộc dãy.',
  },
  {
    id: 'easy-27',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 27',
    text: 'Tìm số bị viết SAI trong dãy: 100, 90, 80, 75, 60, 50.',
    options: [
      { id: 'A', text: '90' },
      { id: 'B', text: '80' },
      { id: 'C', text: '75' },
      { id: 'D', text: '60' },
    ],
    correctOptionId: 'C',
    kind: 'single',
    explanation:
      'Dãy giảm dần 10 đơn vị, sau 80 phải là 70, nên 75 là số sai.',
  },

  // DẠNG 3: CHỌN NHIỀU ĐÁP ÁN ĐÚNG (Câu 28 - 39)
  {
    id: 'easy-28',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 28',
    text: 'Cho dãy số: 4, 8, 12, 16, ... Những số nào thuộc dãy số trên? (Chọn 2 đáp án đúng)',
    options: [
      { id: 'A', text: '20' },
      { id: 'B', text: '22' },
      { id: 'C', text: '24' },
      { id: 'D', text: '26' },
    ],
    correctOptionId: 'A',
    correctOptionIds: ['A', 'C'],
    kind: 'multiple',
    explanation:
      'Quy luật cộng 4: 16 + 4 = 20 và 20 + 4 = 24.',
  },
  {
    id: 'easy-29',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 29',
    text: 'Những phát biểu nào ĐÚNG về dãy số: 1, 2, 4, 8, 16, ...? (Chọn 2 đáp án đúng)',
    options: [
      { id: 'A', text: 'Số sau gấp đôi số trước.' },
      { id: 'B', text: 'Đây là dãy số cách đều.' },
      { id: 'C', text: 'Số hạng thứ 6 là 32.' },
      { id: 'D', text: 'Dãy chỉ toàn số chẵn.' },
    ],
    correctOptionId: 'A',
    correctOptionIds: ['A', 'C'],
    kind: 'multiple',
    explanation:
      'Ta có 1×2=2, 2×2=4, 4×2=8, 8×2=16, 16×2=32 nên số hạng thứ 6 là 32.',
  },
  {
    id: 'easy-30',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 30',
    text: 'Tìm hai số tiếp theo của dãy: 50, 45, 40, 35, ... (Chọn 2 đáp án đúng)',
    options: [
      { id: 'A', text: '30' },
      { id: 'B', text: '32' },
      { id: 'C', text: '25' },
      { id: 'D', text: '20' },
    ],
    correctOptionId: 'A',
    correctOptionIds: ['A', 'C'],
    kind: 'multiple',
    explanation:
      'Dãy giảm dần 5 đơn vị: 35 - 5 = 30 và 30 - 5 = 25.',
  },
  {
    id: 'easy-31',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 31',
    text: 'Cho dãy số: 3, 6, 9, 12, ... Những số nào thuộc dãy số này? (Chọn 2 đáp án đúng)',
    options: [
      { id: 'A', text: '15' },
      { id: 'B', text: '16' },
      { id: 'C', text: '18' },
      { id: 'D', text: '20' },
    ],
    correctOptionId: 'A',
    correctOptionIds: ['A', 'C'],
    kind: 'multiple',
    explanation:
      'Quy luật cộng 3: 12 + 3 = 15 và 15 + 3 = 18.',
  },
  {
    id: 'easy-32',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 32',
    text: 'Những nhận xét nào ĐÚNG về dãy số: 10, 20, 30, 40, 50? (Chọn 2 đáp án đúng)',
    options: [
      { id: 'A', text: 'Đây là dãy số tròn chục tăng dần.' },
      { id: 'B', text: 'Dãy số có 6 số hạng.' },
      { id: 'C', text: 'Số đứng sau hơn số đứng trước 10 đơn vị.' },
      { id: 'D', text: 'Số ở chính giữa dãy là 20.' },
    ],
    correctOptionId: 'A',
    correctOptionIds: ['A', 'C'],
    kind: 'multiple',
    explanation:
      'Dãy gồm 5 số tròn chục, mỗi bước tăng 10 đơn vị. Do đó A và C đúng.',
  },
  {
    id: 'easy-33',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 33',
    text: 'Cho dãy số: 2, 5, 8, 11, ... Hai số tiếp theo của dãy là: (Chọn 2 đáp án đúng)',
    options: [
      { id: 'A', text: '13' },
      { id: 'B', text: '14' },
      { id: 'C', text: '17' },
      { id: 'D', text: '18' },
    ],
    correctOptionId: 'B',
    correctOptionIds: ['B', 'C'],
    kind: 'multiple',
    explanation:
      'Quy luật cộng 3: 11 + 3 = 14 và 14 + 3 = 17.',
  },
  {
    id: 'easy-34',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 34',
    text: 'Những số nào sau đây thuộc dãy số: 9, 18, 27, 36, ...? (Chọn 2 đáp án đúng)',
    options: [
      { id: 'A', text: '45' },
      { id: 'B', text: '48' },
      { id: 'C', text: '54' },
      { id: 'D', text: '60' },
    ],
    correctOptionId: 'A',
    correctOptionIds: ['A', 'C'],
    kind: 'multiple',
    explanation:
      'Quy luật cộng 9 (bảng nhân 9): 36 + 9 = 45 và 45 + 9 = 54.',
  },
  {
    id: 'easy-35',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 35',
    text: 'Cho dãy số: 64, 32, 16, ... Những khẳng định nào ĐÚNG? (Chọn 2 đáp án đúng)',
    options: [
      { id: 'A', text: 'Số tiếp theo là 8.' },
      { id: 'B', text: 'Quy luật là trừ đi 16.' },
      { id: 'C', text: 'Số hạng thứ 5 của dãy là 4.' },
      { id: 'D', text: 'Dãy số tăng dần.' },
    ],
    correctOptionId: 'A',
    correctOptionIds: ['A', 'C'],
    kind: 'multiple',
    explanation:
      'Quy luật chia 2: 16 : 2 = 8 (số thứ 4) và 8 : 2 = 4 (số thứ 5).',
  },
  {
    id: 'easy-36',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 36',
    text: 'Tìm hai số thuộc dãy số: 11, 22, 33, 44, ... (Chọn 2 đáp án đúng)',
    options: [
      { id: 'A', text: '55' },
      { id: 'B', text: '65' },
      { id: 'C', text: '77' },
      { id: 'D', text: '80' },
    ],
    correctOptionId: 'A',
    correctOptionIds: ['A', 'C'],
    kind: 'multiple',
    explanation:
      'Quy luật cộng 11: các số tiếp theo là 55, 66, 77, 88.',
  },
  {
    id: 'easy-37',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 37',
    text: 'Cho dãy số: 1, 4, 9, 16, 25, ... Phát biểu nào ĐÚNG? (Chọn 2 đáp án đúng)',
    options: [
      { id: 'A', text: 'Số thứ 6 là 36.' },
      { id: 'B', text: 'Đây là dãy số cách đều.' },
      { id: 'C', text: 'Các số là tích của hai số tự nhiên giống nhau.' },
      { id: 'D', text: 'Số thứ 6 là 30.' },
    ],
    correctOptionId: 'A',
    correctOptionIds: ['A', 'C'],
    kind: 'multiple',
    explanation:
      '1=1×1, 4=2×2, 9=3×3, 16=4×4, 25=5×5, nên số thứ 6 là 6×6 = 36.',
  },
  {
    id: 'easy-38',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 38',
    text: 'Những số nào thuộc dãy số giảm dần: 100, 85, 70, ...? (Chọn 2 đáp án đúng)',
    options: [
      { id: 'A', text: '55' },
      { id: 'B', text: '50' },
      { id: 'C', text: '40' },
      { id: 'D', text: '45' },
    ],
    correctOptionId: 'A',
    correctOptionIds: ['A', 'C'],
    kind: 'multiple',
    explanation:
      'Quy luật trừ 15: 70 - 15 = 55 và 55 - 15 = 40.',
  },
  {
    id: 'easy-39',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 39',
    text: 'Cho dãy số: 5, 10, 20, 40, ... Chọn 2 nhận xét ĐÚNG:',
    options: [
      { id: 'A', text: 'Số sau gấp đôi số trước.' },
      { id: 'B', text: 'Số tiếp theo là 60.' },
      { id: 'C', text: 'Số tiếp theo là 80.' },
      { id: 'D', text: 'Quy luật là cộng thêm 5.' },
    ],
    correctOptionId: 'A',
    correctOptionIds: ['A', 'C'],
    kind: 'multiple',
    explanation:
      '5×2=10, 10×2=20, 20×2=40, nên số tiếp theo là 40×2 = 80.',
  },

  // DẠNG 4: CHỌN NHIỀU ĐÁP ÁN SAI / KHÔNG THUỘC (Câu 40 - 51)
  {
    id: 'easy-40',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 40',
    text: 'Cho dãy số: 2, 5, 8, 11, 14, ... Những số nào KHÔNG thuộc dãy số này? (Chọn 2 đáp án sai/không thuộc)',
    options: [
      { id: 'A', text: '17' },
      { id: 'B', text: '18' },
      { id: 'C', text: '20' },
      { id: 'D', text: '21' },
    ],
    correctOptionId: 'B',
    correctOptionIds: ['B', 'D'],
    kind: 'multiple',
    explanation:
      'Quy luật cộng 3: 14+3=17, 17+3=20. Do đó 18 và 21 không thuộc dãy.',
  },
  {
    id: 'easy-41',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 41',
    text: 'Cho dãy số: 100, 200, 300, 400, ... Những nhận định nào SAI? (Chọn 2 đáp án sai)',
    options: [
      { id: 'A', text: 'Dãy số giảm dần 100 đơn vị.' },
      { id: 'B', text: 'Số hạng thứ 5 là 500.' },
      { id: 'C', text: 'Số 450 nằm trong dãy số này.' },
      { id: 'D', text: 'Đây là dãy các số tròn trăm tăng dần.' },
    ],
    correctOptionId: 'A',
    correctOptionIds: ['A', 'C'],
    kind: 'multiple',
    explanation:
      'Dãy số tăng dần chứ không giảm dần, và chỉ chứa số tròn trăm nên không có 450.',
  },
  {
    id: 'easy-42',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 42',
    text: 'Những số nào SAI quy luật của dãy: 11, 22, 33, 44, ...? (Chọn 2 đáp án sai)',
    options: [
      { id: 'A', text: '55' },
      { id: 'B', text: '60' },
      { id: 'C', text: '77' },
      { id: 'D', text: '85' },
    ],
    correctOptionId: 'B',
    correctOptionIds: ['B', 'D'],
    kind: 'multiple',
    explanation:
      'Quy luật cộng 11, các số đúng phải là 55, 66, 77, 88. Vậy 60 và 85 sai.',
  },
  {
    id: 'easy-43',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 43',
    text: 'Cho dãy số: 6, 12, 18, 24, ... Hai số nào KHÔNG thuộc dãy? (Chọn 2 đáp án sai/không thuộc)',
    options: [
      { id: 'A', text: '30' },
      { id: 'B', text: '32' },
      { id: 'C', text: '36' },
      { id: 'D', text: '40' },
    ],
    correctOptionId: 'B',
    correctOptionIds: ['B', 'D'],
    kind: 'multiple',
    explanation:
      'Quy luật cộng 6 (bảng nhân 6): 24+6=30, 30+6=36. Số 32 và 40 không chia hết cho 6.',
  },
  {
    id: 'easy-44',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 44',
    text: 'Xét dãy số: 80, 70, 60, 50, ... Hai phát biểu nào SAI? (Chọn 2 đáp án sai)',
    options: [
      { id: 'A', text: 'Dãy số giảm dần 10 đơn vị.' },
      { id: 'B', text: 'Số tiếp theo là 45.' },
      { id: 'C', text: 'Số 0 sẽ xuất hiện nếu kéo dài dãy.' },
      { id: 'D', text: 'Đây là dãy số tăng dần.' },
    ],
    correctOptionId: 'B',
    correctOptionIds: ['B', 'D'],
    kind: 'multiple',
    explanation:
      'Dãy giảm dần 10 đơn vị nên số tiếp theo là 40 (không phải 45) và dãy giảm dần (không phải tăng).',
  },
  {
    id: 'easy-45',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 45',
    text: 'Những số nào KHÔNG thuộc dãy số chẵn: 2, 4, 6, 8, ...? (Chọn 2 đáp án sai/không thuộc)',
    options: [
      { id: 'A', text: '100' },
      { id: 'B', text: '101' },
      { id: 'C', text: '204' },
      { id: 'D', text: '305' },
    ],
    correctOptionId: 'B',
    correctOptionIds: ['B', 'D'],
    kind: 'multiple',
    explanation:
      'Dãy chỉ gồm các số chẵn (tận cùng 0, 2, 4, 6, 8). Số 101 và 305 là số lẻ.',
  },
  {
    id: 'easy-46',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 46',
    text: 'Cho dãy số: 1, 3, 9, 27, ... Hai khẳng định nào SAI? (Chọn 2 đáp án sai)',
    options: [
      { id: 'A', text: 'Quy luật là nhân 3.' },
      { id: 'B', text: 'Số tiếp theo là 54.' },
      { id: 'C', text: 'Số tiếp theo là 81.' },
      { id: 'D', text: 'Đây là dãy số cách đều.' },
    ],
    correctOptionId: 'B',
    correctOptionIds: ['B', 'D'],
    kind: 'multiple',
    explanation:
      'Số tiếp theo là 27 × 3 = 81 (nên 54 sai) và khoảng cách giữa các số không bằng nhau (nên không cách đều).',
  },
  {
    id: 'easy-47',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 47',
    text: 'Tìm 2 số KHÔNG thuộc dãy số: 5, 10, 15, 20, ... (Chọn 2 đáp án sai/không thuộc)',
    options: [
      { id: 'A', text: '45' },
      { id: 'B', text: '52' },
      { id: 'C', text: '60' },
      { id: 'D', text: '73' },
    ],
    correctOptionId: 'B',
    correctOptionIds: ['B', 'D'],
    kind: 'multiple',
    explanation:
      'Các số trong dãy phải chia hết cho 5 (tận cùng là 0 hoặc 5). Số 52 và 73 không thỏa mãn.',
  },
  {
    id: 'easy-48',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 48',
    text: 'Cho dãy số: 30, 27, 24, 21, ... Hai nhận xét nào SAI? (Chọn 2 đáp án sai)',
    options: [
      { id: 'A', text: 'Quy luật là trừ đi 3.' },
      { id: 'B', text: 'Số tiếp theo là 19.' },
      { id: 'C', text: 'Số tiếp theo là 18.' },
      { id: 'D', text: 'Số hạng thứ 6 là 16.' },
    ],
    correctOptionId: 'B',
    correctOptionIds: ['B', 'D'],
    kind: 'multiple',
    explanation:
      '21 - 3 = 18 (số thứ 5) và 18 - 3 = 15 (số thứ 6). Nên 19 và 16 là sai.',
  },
  {
    id: 'easy-49',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 49',
    text: 'Những số nào KHÔNG xuất hiện trong dãy: 12, 24, 36, 48, ...? (Chọn 2 đáp án sai/không thuộc)',
    options: [
      { id: 'A', text: '60' },
      { id: 'B', text: '70' },
      { id: 'C', text: '72' },
      { id: 'D', text: '80' },
    ],
    correctOptionId: 'B',
    correctOptionIds: ['B', 'D'],
    kind: 'multiple',
    explanation:
      'Quy luật cộng 12: 48 + 12 = 60, 60 + 12 = 72. Vậy 70 và 80 không thuộc dãy.',
  },
  {
    id: 'easy-50',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 50',
    text: 'Cho dãy số: 1, 5, 9, 13, ... Hai phát biểu nào SAI? (Chọn 2 đáp án sai)',
    options: [
      { id: 'A', text: 'Số sau hơn số trước 4 đơn vị.' },
      { id: 'B', text: 'Dãy gồm toàn các số lẻ.' },
      { id: 'C', text: 'Số hạng thứ 5 là 18.' },
      { id: 'D', text: 'Số hạng thứ 6 là 20.' },
    ],
    correctOptionId: 'C',
    correctOptionIds: ['C', 'D'],
    kind: 'multiple',
    explanation:
      '13 + 4 = 17 (số thứ 5) và 17 + 4 = 21 (số thứ 6).',
  },
  {
    id: 'easy-51',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 51',
    text: 'Tìm 2 số KHÔNG thuộc dãy: 1000, 900, 800, 700, ... (Chọn 2 đáp án sai/không thuộc)',
    options: [
      { id: 'A', text: '600' },
      { id: 'B', text: '550' },
      { id: 'C', text: '400' },
      { id: 'D', text: '250' },
    ],
    correctOptionId: 'B',
    correctOptionIds: ['B', 'D'],
    kind: 'multiple',
    explanation:
      'Dãy giảm dần 100 đơn vị gồm các số tròn trăm, nên 550 và 250 không thuộc dãy.',
  },

  // DẠNG 5: ĐÚNG / SAI NHIỀU MỆNH ĐỀ (Câu 52 - 63) → mã hóa dạng điền mẫu D/S
  {
    id: 'easy-52',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 52',
    text:
      'Xét tính Đúng / Sai của các nhận định về dãy số: 7, 14, 21, 28, ...\n' +
      'a) Quy luật của dãy là cộng thêm 7.\n' +
      'b) Số hạng thứ 5 là 36.\n' +
      'c) Tất cả các số trong dãy đều chia hết cho 7.\n' +
      'd) Số 42 là số hạng thứ 6 của dãy.\n' +
      'Hãy ghi đáp án dạng 4 chữ cái D hoặc S theo thứ tự a,b,c,d (ví dụ: D,S,D,D).',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['D,S,D,D', 'd,s,d,d', 'DSDD', 'dsdd'],
    explanation:
      'Quy luật cộng 7. Số thứ 5 là 35 (nên b sai); 35 + 7 = 42 (số thứ 6 nên d đúng). Mẫu đúng: D,S,D,D.',
  },
  {
    id: 'easy-53',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 53',
    text:
      'Xét tính Đúng / Sai về dãy số: 1, 1, 2, 3, 5, 8, ...\n' +
      'a) Đây là dãy số cách đều.\n' +
      'b) Từ số thứ 3, mỗi số bằng tổng hai số liền trước.\n' +
      'c) Số tiếp theo của dãy là 13.\n' +
      'd) Số đứng sau số 13 là 20.\n' +
      'Ghi đáp án dạng D,S,D,D theo thứ tự a,b,c,d.',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['S,D,D,S', 's,d,d,s', 'SDDS', 'sdds'],
    explanation:
      'Đây không phải dãy cách đều; từ số thứ 3 trở đi, mỗi số bằng tổng hai số trước; 5 + 8 = 13; 8 + 13 = 21 nên d sai. Mẫu đúng: S,D,D,S.',
  },
  {
    id: 'easy-54',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 54',
    text:
      'Xét tính Đúng / Sai về dãy số: 99, 88, 77, 66, ...\n' +
      'a) Dãy số giảm dần 11 đơn vị.\n' +
      'b) Số tiếp theo là 55.\n' +
      'c) Số cuối cùng có 2 chữ số của dãy là 10.\n' +
      'd) Dãy có tất cả 9 số có hai chữ số.\n' +
      'Ghi đáp án dạng 4 chữ cái D hoặc S theo thứ tự a,b,c,d.',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['D,D,S,D', 'd,d,s,d', 'DDSD', 'ddsd'],
    explanation:
      'Các số giảm 11: 99, 88, 77, 66, 55, 44, 33, 22, 11 nên a, b, d đúng; c sai. Mẫu đúng: D,D,S,D.',
  },
  {
    id: 'easy-55',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 55',
    text:
      'Xét tính Đúng / Sai về dãy số: 2, 4, 6, 8, 10, 12\n' +
      'a) Dãy số có 6 số hạng.\n' +
      'b) Đây là dãy số chẵn liên tiếp.\n' +
      'c) Tổng số đầu và số cuối là 14.\n' +
      'd) Số hạng thứ 4 của dãy là 6.\n' +
      'Ghi đáp án dạng D hoặc S (ví dụ: D,D,D,S).',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['D,D,D,S', 'd,d,d,s', 'DDDS', 'ddds'],
    explanation:
      'Có 6 số hạng; là dãy số chẵn liên tiếp; 2 + 12 = 14; số thứ 4 là 8 nên d sai. Mẫu đúng: D,D,D,S.',
  },
  {
    id: 'easy-56',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 56',
    text:
      'Xét tính Đúng / Sai về dãy số: 5, 10, 15, 20, 25, ...\n' +
      'a) Số đứng sau hơn số đứng trước 5 đơn vị.\n' +
      'b) Số hạng thứ 6 là 30.\n' +
      'c) Số 33 thuộc dãy số này.\n' +
      'd) Các số trong dãy đều chia hết cho 5.\n' +
      'Ghi đáp án dạng 4 chữ cái D hoặc S theo thứ tự a,b,c,d.',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['D,D,S,D', 'd,d,s,d', 'DDSD', 'ddsd'],
    explanation:
      'Dãy cộng 5; số thứ 6 là 30; 33 không chia hết cho 5; mọi số trong dãy chia hết cho 5. Mẫu đúng: D,D,S,D.',
  },
  {
    id: 'easy-57',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 57',
    text:
      'Xét tính Đúng / Sai về dãy số: 3, 6, 12, 24, ...\n' +
      'a) Số sau gấp đôi số trước.\n' +
      'b) Đây là dãy số cộng thêm 3.\n' +
      'c) Số tiếp theo là 48.\n' +
      'd) Số 30 nằm trong dãy này.\n' +
      'Ghi đáp án dạng D,S,D,S theo thứ tự a,b,c,d.',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['D,S,D,S', 'd,s,d,s', 'DSDS', 'dsds'],
    explanation:
      'Quy luật nhân 2 nên a, c đúng; không phải cộng 3 và không có 30 trong dãy. Mẫu đúng: D,S,D,S.',
  },
  {
    id: 'easy-58',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 58',
    text:
      'Xét tính Đúng / Sai về dãy số: 100, 95, 90, 85, ...\n' +
      'a) Dãy giảm dần 5 đơn vị.\n' +
      'b) Số tiếp theo là 80.\n' +
      'c) Số hạng thứ 6 là 70.\n' +
      'd) Dãy số tăng dần.\n' +
      'Ghi đáp án dạng D,D,S,S theo thứ tự a,b,c,d.',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['D,D,S,S', 'd,d,s,s', 'DDSS', 'ddss'],
    explanation:
      'Dãy giảm 5 đơn vị; sau 85 là 80; số thứ 5 là 80, số thứ 6 là 75 nên c sai; d sai vì dãy không tăng. Mẫu đúng: D,D,S,S.',
  },
  {
    id: 'easy-59',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 59',
    text:
      'Xét tính Đúng / Sai về dãy số: 1, 4, 7, 10, 13, ...\n' +
      'a) Khoảng cách giữa hai số liền nhau là 3.\n' +
      'b) Số tiếp theo là 16.\n' +
      'c) Số 19 là số hạng thứ 7.\n' +
      'd) Dãy chỉ gồm toàn số lẻ.\n' +
      'Ghi đáp án dạng D,D,D,S theo thứ tự a,b,c,d.',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['D,D,D,S', 'd,d,d,s', 'DDDS', 'ddds'],
    explanation:
      'Dãy cộng 3; số thứ 6 là 16, thứ 7 là 19; trong dãy có số chẵn (4, 10, 16) nên d sai. Mẫu đúng: D,D,D,S.',
  },
  {
    id: 'easy-60',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 60',
    text:
      'Xét tính Đúng / Sai về dãy số: 10, 30, 50, 70, 90\n' +
      'a) Dãy số tăng dần 20 đơn vị.\n' +
      'b) Dãy số có 5 số hạng.\n' +
      'c) Số ở chính giữa dãy là 50.\n' +
      'd) Số tiếp theo nếu viết tiếp là 100.\n' +
      'Ghi đáp án dạng D,D,D,S theo thứ tự a,b,c,d.',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['D,D,D,S', 'd,d,d,s', 'DDDS', 'ddds'],
    explanation:
      'Mỗi bước tăng 20; có 5 số hạng; số giữa là 50; nếu viết tiếp thì 90 + 20 = 110, không phải 100. Mẫu đúng: D,D,D,S.',
  },
  {
    id: 'easy-61',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 61',
    text:
      'Xét tính Đúng / Sai về dãy số: 8, 16, 24, 32, ...\n' +
      'a) Quy luật của dãy là cộng thêm 8.\n' +
      'b) Số tiếp theo là 40.\n' +
      'c) Đây là bảng nhân 8.\n' +
      'd) Số 45 thuộc dãy số này.\n' +
      'Ghi đáp án dạng 4 chữ cái D hoặc S theo thứ tự a,b,c,d.',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['D,D,D,S', 'd,d,d,s', 'DDDS', 'ddds'],
    explanation:
      'Dãy cộng 8, nên 32 + 8 = 40; các số là bội của 8; 45 không thuộc dãy. Mẫu đúng: D,D,D,S.',
  },
  {
    id: 'easy-62',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 62',
    text:
      'Xét tính Đúng / Sai về dãy số: 81, 27, 9, 3, 1\n' +
      'a) Dãy số giảm dần.\n' +
      'b) Quy luật là số trước chia 3 được số sau.\n' +
      'c) Dãy số có 5 số hạng.\n' +
      'd) Số đứng trước số 9 là 18.\n' +
      'Ghi đáp án dạng 4 chữ cái D hoặc S theo thứ tự a,b,c,d.',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['D,D,D,S', 'd,d,d,s', 'DDDS', 'ddds'],
    explanation:
      'Mỗi số chia 3 được số sau: 81, 27, 9, 3, 1; d sai vì số đứng trước 9 là 27. Mẫu đúng: D,D,D,S.',
  },
  {
    id: 'easy-63',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 63',
    text:
      'Xét tính Đúng / Sai về dãy số: 2, 12, 22, 32, 42, ...\n' +
      'a) Số sau hơn số trước 10 đơn vị.\n' +
      'b) Các số đều có chữ số hàng đơn vị là 2.\n' +
      'c) Số tiếp theo là 52.\n' +
      'd) Số hạng thứ 7 là 60.\n' +
      'Ghi đáp án dạng D,D,D,S theo thứ tự a,b,c,d.',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['D,D,D,S', 'd,d,d,s', 'DDDS', 'ddds'],
    explanation:
      'Mỗi bước cộng 10 và tận cùng là 2; số thứ 6 là 52, số thứ 7 là 62. Mẫu đúng: D,D,D,S.',
  },

  // DẠNG 7: ĐIỀN KHUYẾT (Câu 76 - 88) → shortText số đơn
  {
    id: 'easy-76',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 76',
    text: 'Điền số thích hợp vào chỗ trống: 12, 15, 18, ....., 24, 27',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['21'],
    explanation:
      'Quy luật cộng 3. Ta có 18 + 3 = 21.',
  },
  {
    id: 'easy-77',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 77',
    text: 'Điền số thích hợp vào chỗ trống: 64, 32, 16, ....., 4, 2',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['8'],
    explanation:
      'Quy luật chia 2. Ta có 16 : 2 = 8.',
  },
  {
    id: 'easy-78',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 78',
    text: 'Điền số thích hợp vào chỗ trống: 1, 4, 9, 16, ....., 36',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['25'],
    explanation:
      'Quy luật các số chính phương: 1×1, 2×2, 3×3, 4×4, 5×5, 6×6. Thiếu 5×5 = 25.',
  },
  {
    id: 'easy-79',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 79',
    text: 'Điền số thích hợp vào chỗ trống: 45, 40, 35, ....., 25, 20',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['30'],
    explanation:
      'Quy luật trừ 5. Ta có 35 - 5 = 30.',
  },
  {
    id: 'easy-80',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 80',
    text: 'Điền số thích hợp vào chỗ trống: 2, 6, 10, 14, ....., 22',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['18'],
    explanation:
      'Quy luật cộng 4. Ta có 14 + 4 = 18.',
  },
  {
    id: 'easy-81',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 81',
    text: 'Điền số thích hợp vào chỗ trống: 90, 81, 72, ....., 54, 45',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['63'],
    explanation:
      'Quy luật trừ 9. Ta có 72 - 9 = 63.',
  },
  {
    id: 'easy-82',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 82',
    text: 'Điền số thích hợp vào chỗ trống: 3, 6, 12, ....., 48, 96',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['24'],
    explanation:
      'Quy luật nhân 2. Ta có 12 × 2 = 24.',
  },
  {
    id: 'easy-83',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 83',
    text: 'Điền số thích hợp vào chỗ trống: 100, 80, 60, ....., 20',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['40'],
    explanation:
      'Quy luật trừ 20. Ta có 60 - 20 = 40.',
  },
  {
    id: 'easy-84',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 84',
    text: 'Điền số thích hợp vào chỗ trống: 7, 14, 21, ....., 35, 42',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['28'],
    explanation:
      'Quy luật cộng 7. Ta có 21 + 7 = 28.',
  },
  {
    id: 'easy-85',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 85',
    text: 'Điền số thích hợp vào chỗ trống: 1, 3, 5, 7, ....., 11, 13',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['9'],
    explanation:
      'Dãy số lẻ liên tiếp (cộng 2). Ta có 7 + 2 = 9.',
  },
  {
    id: 'easy-86',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 86',
    text: 'Điền số thích hợp vào chỗ trống: 200, 400, ....., 800, 1000',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['600'],
    explanation:
      'Quy luật cộng 200. Ta có 400 + 200 = 600.',
  },
  {
    id: 'easy-87',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 87',
    text: 'Điền số thích hợp vào chỗ trống: 88, 77, 66, ....., 44, 33',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['55'],
    explanation:
      'Quy luật trừ 11. Ta có 66 - 11 = 55.',
  },
  {
    id: 'easy-88',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 88',
    text: 'Điền số thích hợp vào chỗ trống: 2, 3, 5, 8, ....., 21',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['13'],
    explanation:
      'Quy luật: số sau bằng tổng hai số liền trước. 5 + 8 = 13; 8 + 13 = 21.',
  },

  // DẠNG 8: SẮP XẾP THEO QUY LUẬT (Câu 89 - 100) → shortText dãy số
  {
    id: 'easy-89',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 89',
    text: 'Sắp xếp các số sau thành dãy tăng dần cách đều 4 đơn vị: 17, 5, 13, 9, 21.',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['5, 9, 13, 17, 21', '5,9,13,17,21'],
    explanation:
      'Bắt đầu từ số nhỏ nhất là 5, mỗi lần cộng 4: 5, 9, 13, 17, 21.',
  },
  {
    id: 'easy-90',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 90',
    text: 'Sắp xếp các số sau thành dãy giảm dần theo quy luật chia 3: 9, 81, 3, 27, 243.',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['243, 81, 27, 9, 3', '243,81,27,9,3'],
    explanation:
      'Bắt đầu từ 243, mỗi lần chia 3: 243, 81, 27, 9, 3.',
  },
  {
    id: 'easy-91',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 91',
    text: 'Sắp xếp các số sau thành dãy số sau bằng tổng hai số liền trước: 8, 2, 5, 3, 13.',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['2, 3, 5, 8, 13', '2,3,5,8,13'],
    explanation:
      'Kiểm tra: 2 + 3 = 5; 3 + 5 = 8; 5 + 8 = 13. Dãy đúng: 2, 3, 5, 8, 13.',
  },
  {
    id: 'easy-92',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 92',
    text: 'Sắp xếp các số sau thành dãy số chẵn tăng dần: 16, 10, 14, 12, 18.',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['10, 12, 14, 16, 18', '10,12,14,16,18'],
    explanation:
      'Xếp từ bé đến lớn, cách đều 2 đơn vị: 10, 12, 14, 16, 18.',
  },
  {
    id: 'easy-93',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 93',
    text: 'Sắp xếp các số sau thành dãy giảm dần 5 đơn vị: 35, 50, 40, 45, 30.',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['50, 45, 40, 35, 30', '50,45,40,35,30'],
    explanation:
      'Bắt đầu từ 50, mỗi bước trừ đi 5: 50, 45, 40, 35, 30.',
  },
  {
    id: 'easy-94',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 94',
    text: 'Sắp xếp các số sau thành dãy số nhân đôi tăng dần: 16, 4, 32, 2, 8.',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['2, 4, 8, 16, 32', '2,4,8,16,32'],
    explanation:
      'Bắt đầu từ 2, số sau gấp đôi số trước: 2, 4, 8, 16, 32.',
  },
  {
    id: 'easy-95',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 95',
    text: 'Sắp xếp các số sau thành dãy tăng dần 6 đơn vị: 24, 6, 30, 12, 18.',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['6, 12, 18, 24, 30', '6,12,18,24,30'],
    explanation:
      'Bảng nhân 6 xếp tăng dần: 6, 12, 18, 24, 30.',
  },
  {
    id: 'easy-96',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 96',
    text: 'Sắp xếp các số sau thành dãy giảm dần 10 đơn vị: 70, 90, 60, 100, 80.',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['100, 90, 80, 70, 60', '100,90,80,70,60'],
    explanation:
      'Các số tròn chục xếp từ lớn đến bé: 100, 90, 80, 70, 60.',
  },
  {
    id: 'easy-97',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 97',
    text: 'Sắp xếp các số sau thành dãy tăng dần 7 đơn vị: 28, 14, 35, 7, 21.',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['7, 14, 21, 28, 35', '7,14,21,28,35'],
    explanation:
      'Xếp theo quy luật cộng 7 từ bé đến lớn: 7, 14, 21, 28, 35.',
  },
  {
    id: 'easy-98',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 98',
    text: 'Sắp xếp các số sau thành dãy số lẻ giảm dần: 15, 21, 17, 23, 19.',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['23, 21, 19, 17, 15', '23,21,19,17,15'],
    explanation:
      'Bắt đầu từ 23, mỗi bước trừ 2: 23, 21, 19, 17, 15.',
  },
  {
    id: 'easy-99',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 99',
    text: 'Sắp xếp các số sau thành dãy tăng dần 11 đơn vị: 44, 11, 55, 22, 33.',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['11, 22, 33, 44, 55', '11,22,33,44,55'],
    explanation:
      'Bắt đầu từ 11, mỗi số sau cộng thêm 11: 11, 22, 33, 44, 55.',
  },
  {
    id: 'easy-100',
    difficulty: 'easy',
    source: 'Mức dễ - Câu 100',
    text: 'Sắp xếp các số sau thành dãy giảm dần chia 2: 10, 80, 20, 40, 5.',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['80, 40, 20, 10, 5', '80,40,20,10,5'],
    explanation:
      'Bắt đầu từ 80, mỗi số đứng sau bằng số đứng trước chia 2: 80, 40, 20, 10, 5.',
  },
]

/**
 * @description Các câu hỏi mức vừa.
 * Hiện mới khai báo một phần để trò chơi chạy được, sẽ tiếp tục bổ sung dần.
 */
export const mediumQuestions: Question[] = [
  {
    id: 'medium-1',
    difficulty: 'medium',
    source: 'Mức vừa - Câu 1',
    text: 'Tìm số tiếp theo của dãy số: 2; 5; 9; 14; 20; ...',
    options: [
      { id: 'A', text: '25' },
      { id: 'B', text: '26' },
      { id: 'C', text: '27' },
      { id: 'D', text: '28' },
    ],
    correctOptionId: 'C',
    kind: 'single',
  },
  {
    id: 'medium-2',
    difficulty: 'medium',
    source: 'Mức vừa - Câu 2',
    text: 'Số còn thiếu trong dãy: 3; 6; 12; 24; ?; 96 là:',
    options: [
      { id: 'A', text: '36' },
      { id: 'B', text: '42' },
      { id: 'C', text: '48' },
      { id: 'D', text: '60' },
    ],
    correctOptionId: 'C',
    kind: 'single',
  },
  {
    id: 'medium-3',
    difficulty: 'medium',
    source: 'Mức vừa - Câu 3',
    text: 'Tìm số hạng tiếp theo của dãy: 1; 1; 2; 3; 5; 8; 13; ...',
    options: [
      { id: 'A', text: '18' },
      { id: 'B', text: '20' },
      { id: 'C', text: '21' },
      { id: 'D', text: '24' },
    ],
    correctOptionId: 'C',
    kind: 'single',
  },
  {
    id: 'medium-4',
    difficulty: 'medium',
    source: 'Mức vừa - Câu 4',
    text: 'Cho dãy: 100; 95; 85; 70; 50; ... Số tiếp theo là:',
    options: [
      { id: 'A', text: '20' },
      { id: 'B', text: '25' },
      { id: 'C', text: '30' },
      { id: 'D', text: '35' },
    ],
    correctOptionId: 'B',
    kind: 'single',
  },
  {
    id: 'medium-5',
    difficulty: 'medium',
    source: 'Mức vừa - Câu 5',
    text: 'Tìm chữ cái tiếp theo (bảng chữ cái tiếng Anh): A; C; F; J; O; ...',
    options: [
      { id: 'A', text: 'S' },
      { id: 'B', text: 'T' },
      { id: 'C', text: 'U' },
      { id: 'D', text: 'V' },
    ],
    correctOptionId: 'C',
    kind: 'single',
  },
  {
    id: 'medium-6',
    difficulty: 'medium',
    source: 'Mức vừa - Câu 7',
    text: 'Tìm số thích hợp điền vào chỗ trống: 2; 6; 12; 20; 30; ...',
    options: [
      { id: 'A', text: '40' },
      { id: 'B', text: '42' },
      { id: 'C', text: '44' },
      { id: 'D', text: '46' },
    ],
    correctOptionId: 'B',
    kind: 'single',
  },
  {
    id: 'medium-7',
    difficulty: 'medium',
    source: 'Mức vừa - Câu 8',
    text: 'Cho dãy phân số: 1/2; 2/3; 3/5; 5/8; 8/13; ... Phân số tiếp theo là:',
    options: [
      { id: 'A', text: '11/21' },
      { id: 'B', text: '13/21' },
      { id: 'C', text: '13/20' },
      { id: 'D', text: '15/21' },
    ],
    correctOptionId: 'B',
    kind: 'single',
  },
  {
    id: 'medium-8',
    difficulty: 'medium',
    source: 'Mức vừa - Câu 9',
    text: 'Tìm số hạng thứ 10 của dãy số cách đều: 4; 7; 10; 13; ...',
    options: [
      { id: 'A', text: '28' },
      { id: 'B', text: '31' },
      { id: 'C', text: '34' },
      { id: 'D', text: '37' },
    ],
    correctOptionId: 'B',
    kind: 'single',
  },
  {
    id: 'medium-9',
    difficulty: 'medium',
    source: 'Mức vừa - Câu 10',
    text: 'Số tiếp theo của dãy: 1; 8; 27; 64; 125; ... là:',
    options: [
      { id: 'A', text: '196' },
      { id: 'B', text: '216' },
      { id: 'C', text: '225' },
      { id: 'D', text: '256' },
    ],
    correctOptionId: 'B',
    kind: 'single',
  },
  {
    id: 'medium-10',
    difficulty: 'medium',
    source: 'Mức vừa - Câu 11',
    text: 'Dãy số xen kẽ: 10; 2; 12; 4; 14; 6; 16; ... Số tiếp theo là:',
    options: [
      { id: 'A', text: '8' },
      { id: 'B', text: '10' },
      { id: 'C', text: '18' },
      { id: 'D', text: '20' },
    ],
    correctOptionId: 'A',
    kind: 'single',
  },
  {
    id: 'medium-11',
    difficulty: 'medium',
    source: 'Mức vừa - Câu 12',
    text: 'Tìm số còn thiếu: 5; 11; 23; 47; 95; ...',
    options: [
      { id: 'A', text: '189' },
      { id: 'B', text: '190' },
      { id: 'C', text: '191' },
      { id: 'D', text: '192' },
    ],
    correctOptionId: 'C',
    kind: 'single',
  },
  {
    id: 'medium-12',
    difficulty: 'medium',
    source: 'Mức vừa - Câu 14',
    text: 'Tìm số hạng tiếp theo của dãy: 1; 4; 10; 19; 31; ...',
    options: [
      { id: 'A', text: '43' },
      { id: 'B', text: '45' },
      { id: 'C', text: '46' },
      { id: 'D', text: '49' },
    ],
    correctOptionId: 'C',
    kind: 'single',
  },
  {
    id: 'medium-13',
    difficulty: 'medium',
    source: 'Mức vừa - Câu 15',
    text: 'Số thích hợp điền vào dấu hỏi chấm: 1; 4; 13; 40; 121; ?',
    options: [
      { id: 'A', text: '242' },
      { id: 'B', text: '363' },
      { id: 'C', text: '364' },
      { id: 'D', text: '365' },
    ],
    correctOptionId: 'C',
    kind: 'single',
  },
  {
    id: 'medium-14',
    difficulty: 'medium',
    source: 'Mức vừa - Câu 51',
    text: 'Tìm số tiếp theo của dãy số: 4, 9, 15, 22, 30, ...',
    options: [
      { id: 'A', text: '38' },
      { id: 'B', text: '39' },
      { id: 'C', text: '40' },
      { id: 'D', text: '41' },
    ],
    correctOptionId: 'B',
    kind: 'single',
  },
  {
    id: 'medium-15',
    difficulty: 'medium',
    source: 'Mức vừa - Câu 52',
    text: 'Số thích hợp điền vào dấu chấm hỏi: 5, 10, 20, 40, ?, 160',
    options: [
      { id: 'A', text: '60' },
      { id: 'B', text: '70' },
      { id: 'C', text: '80' },
      { id: 'D', text: '100' },
    ],
    correctOptionId: 'C',
    kind: 'single',
  },
  {
    id: 'medium-16',
    difficulty: 'medium',
    source: 'Mức vừa - Bổ sung 1',
    text: 'Cho dãy: 2; 4; 7; 11; 16; 22; ... Số tiếp theo là:',
    options: [
      { id: 'A', text: '27' },
      { id: 'B', text: '28' },
      { id: 'C', text: '29' },
      { id: 'D', text: '30' },
    ],
    correctOptionId: 'B',
    kind: 'single',
  },
  {
    id: 'medium-17',
    difficulty: 'medium',
    source: 'Mức vừa - Bổ sung 2',
    text: 'Một dãy số có các hiệu lần lượt là 2; 4; 6; 8; ... Bắt đầu từ 3. Số hạng thứ 5 là:',
    options: [
      { id: 'A', text: '19' },
      { id: 'B', text: '21' },
      { id: 'C', text: '22' },
      { id: 'D', text: '24' },
    ],
    correctOptionId: 'A',
    kind: 'single',
  },
  {
    id: 'medium-18',
    difficulty: 'medium',
    source: 'Mức vừa - Bổ sung 3',
    text: 'Tổng ba số hạng đầu của dãy 4; 7; 10; 13; ... là:',
    options: [
      { id: 'A', text: '18' },
      { id: 'B', text: '21' },
      { id: 'C', text: '24' },
      { id: 'D', text: '27' },
    ],
    correctOptionId: 'D',
    kind: 'single',
  },
  {
    id: 'medium-19',
    difficulty: 'medium',
    source: 'Mức vừa - Bổ sung 4',
    text: 'Cho dãy: 9; 18; 27; 36; ... Số hạng thứ 6 là:',
    options: [
      { id: 'A', text: '45' },
      { id: 'B', text: '54' },
      { id: 'C', text: '63' },
      { id: 'D', text: '72' },
    ],
    correctOptionId: 'B',
    kind: 'single',
  },
    {
    id: 'medium-20',
    difficulty: 'medium',
    source: 'Mức vừa - Câu 20',
    text: 'Cho dãy số: 2; 4; 8; 14; 22; 32; ... Nhận định: "Số hạng tiếp theo của dãy là 44."',
    options: [
      { id: 'A', text: 'Đúng' },
      { id: 'B', text: 'Sai' },
    ],
    correctOptionId: 'A',
    kind: 'boolean',
    correctBoolean: true,
    explanation: 'Khoảng cách giữa hai số liên tiếp tăng thêm 2: +2, +4, +6, +8, +10. Bước tiếp theo là +12, nên 32 + 12 = 44.',
  },
  {
    id: 'medium-21',
    difficulty: 'medium',
    source: 'Mức vừa - Câu 21',
    text: 'Cho dãy chữ cái tiếng Anh: B; D; G; K; P; ... Nhận định: "Chữ cái đứng ngay sau chữ P theo quy luật trên là chữ V."',
    options: [
      { id: 'A', text: 'Đúng' },
      { id: 'B', text: 'Sai' },
    ],
    correctOptionId: 'A',
    kind: 'boolean',
    correctBoolean: true,
    explanation: 'Vị trí các chữ cái là 2, 4, 7, 11, 16; khoảng cách lần lượt +2, +3, +4, +5. Bước kế tiếp +6 đưa đến vị trí 22, tức chữ V.',
  },
  {
    id: 'medium-22',
    difficulty: 'medium',
    source: 'Mức vừa - Câu 22',
    text: 'Cho dãy số: 1; 4; 9; 16; 25; ... Nhận định: "Tổng của số hạng thứ 6 và số hạng thứ 7 là 85."',
    options: [
      { id: 'A', text: 'Đúng' },
      { id: 'B', text: 'Sai' },
    ],
    correctOptionId: 'A',
    kind: 'boolean',
    correctBoolean: true,
    explanation: 'Đây là dãy số chính phương. Số thứ 6 là 6 × 6 = 36, số thứ 7 là 7 × 7 = 49; tổng là 85.',
  },
  {
    id: 'medium-23',
    difficulty: 'medium',
    source: 'Mức vừa - Câu 23',
    text: 'Cho dãy số: 243; 81; 27; 9; ... Nhận định: "Số hạng thứ 5 của dãy số là 3."',
    options: [
      { id: 'A', text: 'Đúng' },
      { id: 'B', text: 'Sai' },
    ],
    correctOptionId: 'A',
    kind: 'boolean',
    correctBoolean: true,
    explanation: 'Mỗi số đứng sau bằng số đứng trước chia cho 3. Số thứ 5 là 9 ÷ 3 = 3.',
  },
  {
    id: 'medium-24',
    difficulty: 'medium',
    source: 'Mức vừa - Câu 24',
    text: 'Cho dãy số: 2; 5; 11; 23; 47; ... Nhận định: "Quy luật của dãy là: số đứng sau bằng số đứng trước nhân 2 rồi trừ đi 1."',
    options: [
      { id: 'A', text: 'Đúng' },
      { id: 'B', text: 'Sai' },
    ],
    correctOptionId: 'B',
    kind: 'boolean',
    correctBoolean: false,
    explanation: 'Quy luật đúng là nhân 2 rồi cộng 1: 2 × 2 + 1 = 5; 5 × 2 + 1 = 11; 11 × 2 + 1 = 23.',
  },
  {
    id: 'medium-25',
    difficulty: 'medium',
    source: 'Mức vừa - Câu 25',
    text: 'Cho dãy số: 1; 2; 6; 24; 120; ... Nhận định: "Số hạng thứ 6 của dãy là 720."',
    options: [
      { id: 'A', text: 'Đúng' },
      { id: 'B', text: 'Sai' },
    ],
    correctOptionId: 'A',
    kind: 'boolean',
    correctBoolean: true,
    explanation: 'Mỗi bước nhân với số thứ tự tiếp theo: 1 × 2 = 2; 2 × 3 = 6; 6 × 4 = 24; 24 × 5 = 120. Số thứ 6 là 120 × 6 = 720.',
  },
  {
    id: 'medium-26',
    difficulty: 'medium',
    source: 'Mức vừa - Câu 26',
    text: 'Điền số tiếp theo vào chỗ chấm: 7; 14; 28; 56; ...',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['112'],
    explanation: 'Mỗi số đứng sau gấp đôi số đứng trước: 56 × 2 = 112.',
  },
  {
    id: 'medium-27',
    difficulty: 'medium',
    source: 'Mức vừa - Câu 27',
    text: 'Điền số còn thiếu: 120; 115; 105; 90; ...; 45',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['70'],
    explanation: 'Dãy giảm lần lượt 5, 10, 15, 20, 25 đơn vị. Số còn thiếu là 90 − 20 = 70; tiếp đó 70 − 25 = 45.',
  },
  {
    id: 'medium-28',
    difficulty: 'medium',
    source: 'Mức vừa - Câu 28',
    text: 'Điền chữ cái thích hợp theo bảng chữ cái tiếng Anh: A; Z; B; Y; C; X; D; ...',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['W', 'w'],
    explanation: 'Hai dãy xen kẽ: chữ đầu tiến A, B, C, D; chữ sau lùi Z, Y, X, W. Đáp án là W.',
  },
  {
    id: 'medium-29',
    difficulty: 'medium',
    source: 'Mức vừa - Câu 29',
    text: 'Điền số thích hợp: 3; 4; 7; 11; 18; 29; ...',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['47'],
    explanation: 'Từ số thứ ba, mỗi số bằng tổng hai số liền trước. Số tiếp theo là 18 + 29 = 47.',
  },
  {
    id: 'medium-30',
    difficulty: 'medium',
    source: 'Mức vừa - Câu 30',
    text: 'Điền số còn thiếu: 0; 3; 8; 15; 24; ...; 48',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['35'],
    explanation: 'Các số lần lượt bằng 1²−1, 2²−1, 3²−1, ... Số còn thiếu là 6² − 1 = 35.',
  },
  {
    id: 'medium-31',
    difficulty: 'medium',
    source: 'Mức vừa - Câu 31',
    text: 'Tìm số hạng còn thiếu: 2; 6; 18; 54; ...',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['162'],
    explanation: 'Mỗi số đứng sau gấp 3 lần số đứng trước: 54 × 3 = 162.',
  },
  {
    id: 'medium-32',
    difficulty: 'medium',
    source: 'Mức vừa - Câu 32',
    text: 'Điền chữ cái tiếp theo theo bảng chữ cái tiếng Anh: D; G; K; P; ...',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['V', 'v'],
    explanation: 'Vị trí chữ cái là 4, 7, 11, 16; khoảng cách tăng +3, +4, +5. Bước kế tiếp +6 đến vị trí 22, tức chữ V.',
  },
  {
    id: 'medium-33',
    difficulty: 'medium',
    source: 'Mức vừa - Câu 33',
    text: 'Điền số thích hợp: 10; 11; 13; 16; 20; 25; ...',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['31'],
    explanation: 'Khoảng cách tăng dần +1, +2, +3, +4, +5; bước tiếp theo +6. Vậy 25 + 6 = 31.',
  },
  {
    id: 'medium-34',
    difficulty: 'medium',
    source: 'Mức vừa - Câu 34',
    text: 'Tìm số còn thiếu: 64; 32; 16; 8; 4; ...',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['2'],
    explanation: 'Mỗi số đứng sau bằng số đứng trước chia cho 2: 4 ÷ 2 = 2.',
  },
  {
    id: 'medium-35',
    difficulty: 'medium',
    source: 'Mức vừa - Câu 35',
    text: 'Điền số thích hợp: 1; 3; 7; 15; 31; ...',
    options: [],
    correctOptionId: 'A',
    kind: 'shortText',
    shortAnswers: ['63'],
    explanation: 'Mỗi số đứng sau bằng số đứng trước nhân 2 rồi cộng 1: 31 × 2 + 1 = 63.',
  },
]

/**
 * @description Các câu hỏi mức khó, gồm trắc nghiệm và nhận định Đúng/Sai.
 */
export const hardQuestions: Question[] = [
  {
    id: 'hard-1',
    difficulty: 'hard',
    source: 'Mức khó - Câu 1',
    text: 'Cho dãy số cách đều: 4; 7; 10; 13; ... Số hạng thứ 45 của dãy là:',
    options: [
      { id: 'A', text: '133' },
      { id: 'B', text: '136' },
      { id: 'C', text: '139' },
      { id: 'D', text: '142' },
    ],
    correctOptionId: 'B',
    kind: 'single',
    explanation:
      'Công sai là 3. Số hạng thứ 45 là 4 + 3×(45−1) = 136.',
  },
  {
    id: 'hard-2',
    difficulty: 'hard',
    source: 'Mức khó - Câu 2',
    text: 'Tổng của 30 số hạng đầu tiên trong dãy số 4; 7; 10; 13; ... bằng:',
    options: [
      { id: 'A', text: '1425' },
      { id: 'B', text: '1365' },
      { id: 'C', text: '2850' },
      { id: 'D', text: '91' },
    ],
    correctOptionId: 'A',
    kind: 'single',
    explanation:
      'Số hạng thứ 30 là 4 + 3×29 = 91. Tổng là (4+91)×30÷2 = 1425.',
  },
  {
    id: 'hard-3',
    difficulty: 'hard',
    source: 'Mức khó - Câu 3',
    text: 'Tính tổng các số chẵn từ 2 đến 100: B = 2 + 4 + 6 + ... + 98 + 100. Giá trị của B là:',
    options: [
      { id: 'A', text: '2500' },
      { id: 'B', text: '2550' },
      { id: 'C', text: '5050' },
      { id: 'D', text: '2450' },
    ],
    correctOptionId: 'B',
    kind: 'single',
    explanation:
      'Có (100−2)÷2+1 = 50 số. Tổng B là (2+100)×50÷2 = 2550.',
  },
  {
    id: 'hard-4',
    difficulty: 'hard',
    source: 'Mức khó - Câu 4',
    text: 'Cho dãy số: 2; 6; 10; 14; ... Số hạng thứ 40 của dãy là:',
    options: [
      { id: 'A', text: '154' },
      { id: 'B', text: '158' },
      { id: 'C', text: '160' },
      { id: 'D', text: '162' },
    ],
    correctOptionId: 'B',
    kind: 'single',
    explanation:
      'Công sai là 4. Số hạng thứ 40 là 2 + 4×(40−1) = 158.',
  },
  {
    id: 'hard-5',
    difficulty: 'hard',
    source: 'Mức khó - Câu 5',
    text: 'Tìm x, biết: (x + 3) + (x + 6) + (x + 9) + ... + (x + 60) = 1230. Giá trị của x là:',
    options: [
      { id: 'A', text: '20' },
      { id: 'B', text: '25' },
      { id: 'C', text: '30' },
      { id: 'D', text: '35' },
    ],
    correctOptionId: 'C',
    kind: 'single',
    explanation:
      'Có 20 số hạng trong dãy 3, 6, ..., 60; tổng dãy là (3+60)×20÷2 = 630. Do đó 20x+630=1230, suy ra x=30.',
  },
  {
    id: 'hard-6',
    difficulty: 'hard',
    source: 'Mức khó - Câu 6',
    text: 'Tìm x, biết: (x + 1) + (x + 3) + (x + 5) + ... + (x + 29) = 675. Giá trị của x là:',
    options: [
      { id: 'A', text: '15' },
      { id: 'B', text: '25' },
      { id: 'C', text: '30' },
      { id: 'D', text: '45' },
    ],
    correctOptionId: 'C',
    kind: 'single',
    explanation:
      'Dãy 1, 3, ..., 29 có 15 số, tổng là (1+29)×15÷2 = 225. Vậy 15x+225=675, nên x=30.',
  },
  {
    id: 'hard-7',
    difficulty: 'hard',
    source: 'Mức khó - Câu 7',
    text: 'Một tuyến phố có 55 ngôi nhà được đánh các số tự nhiên liên tiếp. Tổng các số nhà là 3465. Số nhà đầu tiên là:',
    options: [
      { id: 'A', text: '35' },
      { id: 'B', text: '36' },
      { id: 'C', text: '63' },
      { id: 'D', text: '90' },
    ],
    correctOptionId: 'B',
    kind: 'single',
    explanation:
      'Trung bình cộng là 3465÷55=63, nên số đầu và cuối có tổng 126. Hiệu giữa chúng là 54. Số đầu là (126−54)÷2=36.',
  },
  {
    id: 'hard-8',
    difficulty: 'hard',
    source: 'Mức khó - Câu 8',
    text: 'Một khu dân cư có 25 ngôi nhà được đánh các số lẻ liên tiếp. Tổng các số nhà là 3075. Số nhà cuối cùng là:',
    options: [
      { id: 'A', text: '99' },
      { id: 'B', text: '123' },
      { id: 'C', text: '145' },
      { id: 'D', text: '147' },
    ],
    correctOptionId: 'D',
    kind: 'single',
    explanation:
      'Trung bình cộng là 3075÷25=123, nên số đầu và cuối có tổng 246. Hiệu là 2×24=48. Số cuối là (246+48)÷2=147.',
  },
  {
    id: 'hard-9',
    difficulty: 'hard',
    source: 'Mức khó - Câu 9',
    text: 'Viết liên tiếp LAO CAI thành dãy chữ không dấu LAOCAILAOCAI... gồm 1050 chữ cái. Chữ cái cuối cùng là chữ nào?',
    options: [
      { id: 'A', text: 'L' },
      { id: 'B', text: 'A' },
      { id: 'C', text: 'O' },
      { id: 'D', text: 'I' },
    ],
    correctOptionId: 'D',
    kind: 'single',
    explanation:
      'LAOCAI có 6 chữ cái và 1050 chia hết cho 6. Chữ thứ 1050 là chữ cuối của nhóm: I.',
  },
  {
    id: 'hard-10',
    difficulty: 'hard',
    source: 'Mức khó - Câu 10',
    text: 'Dãy CAMDUONGCAMDUONG... lặp lại. Chữ cái thứ 2026 là chữ nào?',
    options: [
      { id: 'A', text: 'C' },
      { id: 'B', text: 'A' },
      { id: 'C', text: 'M' },
      { id: 'D', text: 'D' },
    ],
    correctOptionId: 'B',
    kind: 'single',
    explanation:
      'CAMDUONG có 8 chữ cái. 2026 chia 8 dư 2, chữ thứ hai trong nhóm là A.',
  },
  {
    id: 'hard-11',
    difficulty: 'hard',
    source: 'Mức khó - Câu 11',
    text: 'Lặp lại cụm TIEUHOCCAMDUONG. Chữ cái thứ 500 là chữ gì và thuộc tiếng nào?',
    options: [
      { id: 'A', text: 'Chữ H của tiếng HỌC' },
      { id: 'B', text: 'Chữ O của tiếng HỌC' },
      { id: 'C', text: 'Chữ C của tiếng HỌC' },
      { id: 'D', text: 'Chữ U của tiếng TIỂU' },
    ],
    correctOptionId: 'A',
    kind: 'single',
    explanation:
      'Cụm có 15 chữ cái. 500 chia 15 dư 5, chữ thứ năm là H trong tiếng HOC.',
  },
  {
    id: 'hard-12',
    difficulty: 'hard',
    source: 'Mức khó - Câu 12',
    text: 'Lặp cụm TIEUHOCCAMDUONG, tô mỗi tiếng một màu theo chu kỳ xanh, đỏ, vàng, bắt đầu tiếng TIEU màu xanh. Chữ cái thứ 1000 là chữ nào và màu gì?',
    options: [
      { id: 'A', text: 'Chữ C màu vàng' },
      { id: 'B', text: 'Chữ A màu xanh' },
      { id: 'C', text: 'Chữ C màu đỏ' },
      { id: 'D', text: 'Chữ M màu vàng' },
    ],
    correctOptionId: 'A',
    kind: 'single',
    explanation:
      'Mỗi chu kỳ màu gồm 3 cụm, tức 45 chữ cái. 1000 chia 45 dư 10. Chữ thứ 10 là C đầu tiên của CAM; đó là tiếng thứ ba trong chu kỳ màu và có màu vàng.',
  },
  {
    id: 'hard-13',
    difficulty: 'hard',
    source: 'Mức khó - Câu 13',
    text: 'Viết lặp LAOCAI, tô các tiếng theo thứ tự đỏ, vàng, xanh; tiếng LAO đầu tiên màu đỏ. Chữ cái thứ 2025 có màu gì?',
    options: [
      { id: 'A', text: 'Đỏ' },
      { id: 'B', text: 'Vàng' },
      { id: 'C', text: 'Xanh' },
      { id: 'D', text: 'Tím' },
    ],
    correctOptionId: 'C',
    kind: 'single',
    explanation:
      'Chu kỳ màu gồm 6 tiếng, tương ứng 18 chữ cái. 2025 chia 18 dư 9; chữ thứ 9 thuộc tiếng LAO thứ ba trong chu kỳ, mang màu xanh.',
  },
  {
    id: 'hard-14',
    difficulty: 'hard',
    source: 'Mức khó - Câu 14',
    text: 'Dãy HOANGLIENSONHOANGLIENSON... lặp lại. Chữ cái thứ 1500 là chữ nào?',
    options: [
      { id: 'A', text: 'H' },
      { id: 'B', text: 'O' },
      { id: 'C', text: 'S' },
      { id: 'D', text: 'N' },
    ],
    correctOptionId: 'D',
    kind: 'single',
    explanation:
      'HOANGLIENSON có 12 chữ cái. 1500 chia hết cho 12, nên chữ thứ 1500 là chữ cuối nhóm: N.',
  },
  {
    id: 'hard-15',
    difficulty: 'hard',
    source: 'Mức khó - Câu 15',
    text: 'Trong dãy lặp TIEUHOCCAMDUONG, nếu có 45 chữ H thì có bao nhiêu chữ O và bao nhiêu chữ A?',
    options: [
      { id: 'A', text: '45 chữ O và 45 chữ A' },
      { id: 'B', text: '90 chữ O và 45 chữ A' },
      { id: 'C', text: '45 chữ O và 90 chữ A' },
      { id: 'D', text: '90 chữ O và 90 chữ A' },
    ],
    correctOptionId: 'B',
    kind: 'single',
    explanation:
      'Mỗi cụm có một H, hai O và một A. 45 chữ H tương ứng 45 cụm, nên có 90 chữ O và 45 chữ A.',
  },
  {
    id: 'hard-16',
    difficulty: 'hard',
    source: 'Mức khó - Câu 16',
    text: 'Dãy YTYLAOCAIYTYLAOCAI... lặp lại. Chữ cái thứ 850 là chữ nào?',
    options: [
      { id: 'A', text: 'Y' },
      { id: 'B', text: 'T' },
      { id: 'C', text: 'L' },
      { id: 'D', text: 'A' },
    ],
    correctOptionId: 'C',
    kind: 'single',
    explanation:
      'YTYLAOCAI có 9 chữ cái. 850 chia 9 dư 4; chữ thứ tư trong nhóm là L.',
  },
  {
    id: 'hard-17',
    difficulty: 'hard',
    source: 'Mức khó - Câu 17',
    text: 'Xếp 314 ngôi sao theo thứ tự màu lặp lại: đỏ, vàng, xanh, tím, hồng. Ngôi sao cuối cùng có màu gì?',
    options: [
      { id: 'A', text: 'Đỏ' },
      { id: 'B', text: 'Vàng' },
      { id: 'C', text: 'Xanh' },
      { id: 'D', text: 'Tím' },
    ],
    correctOptionId: 'D',
    kind: 'single',
    explanation:
      '314 chia 5 dư 4. Ngôi sao thứ 314 ứng với màu thứ tư trong chu kỳ: tím.',
  },
  {
    id: 'hard-18',
    difficulty: 'hard',
    source: 'Mức khó - Câu 18',
    text: 'Cắm 175 lá cờ theo thứ tự màu lặp lại: đỏ, vàng, xanh. Có tất cả bao nhiêu lá cờ màu đỏ?',
    options: [
      { id: 'A', text: '57 lá' },
      { id: 'B', text: '58 lá' },
      { id: 'C', text: '59 lá' },
      { id: 'D', text: '60 lá' },
    ],
    correctOptionId: 'C',
    kind: 'single',
    explanation:
      '175 chia 3 được 58 dư 1. Có 58 nhóm đủ màu đỏ và thêm lá dư đầu tiên màu đỏ, tổng cộng 59 lá.',
  },
  {
    id: 'hard-19',
    difficulty: 'hard',
    source: 'Mức khó - Câu 19',
    text: 'Viết lặp PHANXIPANGPHANXIPANG... Chữ cái thứ 428 là chữ nào?',
    options: [
      { id: 'A', text: 'P' },
      { id: 'B', text: 'A' },
      { id: 'C', text: 'N' },
      { id: 'D', text: 'G' },
    ],
    correctOptionId: 'B',
    kind: 'single',
    explanation:
      'PHANXIPANG có 10 chữ cái. 428 chia 10 dư 8; chữ thứ tám trong nhóm PHANXIPANG là A.',
  },
  {
    id: 'hard-20',
    difficulty: 'hard',
    source: 'Mức khó - Câu 20',
    text: 'Viết liền các số tự nhiên liên tiếp 123456789101112... Chữ số thứ 250 là chữ số nào?',
    options: [
      { id: 'A', text: '1' },
      { id: 'B', text: '9' },
      { id: 'C', text: '0' },
      { id: 'D', text: '2' },
    ],
    correctOptionId: 'A',
    kind: 'single',
    explanation:
      'Các số 1 chữ số dùng 9 chữ số; các số 2 chữ số dùng 180 chữ số. Còn 61 chữ số thuộc nhóm số 3 chữ số. Sau 20 số (60 chữ số) là số 119; chữ số thứ 250 là chữ số đầu tiên của số kế tiếp 120, tức 1.',
  },
  {
    id: 'hard-21',
    difficulty: 'hard',
    source: 'Mức khó - Câu 21',
    text: 'Nhận định: "Số 162 không thuộc dãy 2; 6; 10; 14; ... vì 162 không chia hết cho 4."',
    options: [],
    correctOptionId: 'A',
    kind: 'boolean',
    correctBoolean: false,
    explanation:
      'Các số hạng của dãy chia 4 dư 2. Vì 162 chia 4 dư 2 nên thuộc dãy; cụ thể 162 là số hạng thứ 41. Nhận định đã cho là sai.',
  },
  {
    id: 'hard-22',
    difficulty: 'hard',
    source: 'Mức khó - Câu 22',
    text: 'Trong dãy lặp TIEUHOCCAMDUONG, một bạn đếm được tất cả 135 chữ C. Nhận định: "Bạn học sinh đó đã đếm sai."',
    options: [],
    correctOptionId: 'A',
    kind: 'boolean',
    correctBoolean: true,
    explanation:
      'Mỗi cụm TIEUHOCCAMDUONG có 2 chữ C. Tổng số chữ C khi đếm đủ các cụm phải là số chẵn; 135 là số lẻ nên bạn đã đếm sai.',
  },
  {
    id: 'hard-23',
    difficulty: 'hard',
    source: 'Mức khó - Câu 23',
    text: 'Trong dãy lặp LAOCAI, khi đếm được 80 chữ A thì có 40 chữ L. Nhận định này đúng hay sai?',
    options: [],
    correctOptionId: 'A',
    kind: 'boolean',
    correctBoolean: true,
    explanation:
      'Mỗi cụm LAOCAI có 2 chữ A và 1 chữ L. Có 80 chữ A tương ứng 40 cụm, nên có 40 chữ L.',
  },
  {
    id: 'hard-24',
    difficulty: 'hard',
    source: 'Mức khó - Câu 24',
    text: 'Trong dãy lặp YTYLAOCAI, một bạn đếm được 55 chữ Y. Nhận định: "Bạn đó đã đếm đúng."',
    options: [],
    correctOptionId: 'A',
    kind: 'boolean',
    correctBoolean: false,
    explanation:
      'Mỗi cụm YTYLAOCAI có 2 chữ Y. Nếu đếm đủ các cụm thì tổng số chữ Y phải chẵn; 55 là số lẻ nên bạn đã đếm sai.',
  },

  // BỔ SUNG CÂU 25 – 30: ĐÚNG / SAI
  {
    id: 'hard-25',
    difficulty: 'hard',
    source: 'Mức khó - Câu 25',
    text:
      'Lớp 4A Trường Tiểu học Cam Đường xếp 422 quyển vở vào thùng theo thứ tự màu bìa: xanh, đỏ, tím, vàng. ' +
      'Số quyển vở màu xanh nhiều hơn số quyển vở màu vàng 1 quyển.',
    options: [],
    correctOptionId: 'A',
    kind: 'boolean',
    correctBoolean: true,
    explanation:
      '422 : 4 = 105 (nhóm) dư 2 quyển (rơi vào màu xanh và đỏ). ' +
      'Do đó xanh và đỏ mỗi màu có 105 + 1 = 106 quyển; tím và vàng mỗi màu có 105 quyển. ' +
      'Vì vậy số vở màu xanh nhiều hơn màu vàng 1 quyển.',
  },
  {
    id: 'hard-26',
    difficulty: 'hard',
    source: 'Mức khó - Câu 26',
    text:
      'Treo 120 chiếc đèn lồng trang trí lễ hội ở Sa Pa theo thứ tự màu: đỏ, vàng, cam. ' +
      'Chiếc đèn lồng thứ 120 có màu cam.',
    options: [],
    correctOptionId: 'A',
    kind: 'boolean',
    correctBoolean: true,
    explanation:
      'Chu kỳ 3 màu: đỏ, vàng, cam. 120 : 3 = 40 (chia hết cho 3) nên chiếc thứ 120 là chiếc cuối của nhóm thứ 40, mang màu cam.',
  },
  {
    id: 'hard-27',
    difficulty: 'hard',
    source: 'Mức khó - Câu 27',
    text:
      'Khi viết các số lẻ liên tiếp liền nhau: 13579111315..., để viết hết các số lẻ có 1 chữ số và 2 chữ số cần dùng tất cả 95 chữ số.',
    options: [],
    correctOptionId: 'A',
    kind: 'boolean',
    correctBoolean: true,
    explanation:
      'Có 5 số lẻ một chữ số (1; 3; 5; 7; 9) dùng 5 chữ số. ' +
      'Có (99 − 11) : 2 + 1 = 45 số lẻ hai chữ số, dùng 45 × 2 = 90 chữ số. ' +
      'Tổng cộng 5 + 90 = 95 chữ số.',
  },
  {
    id: 'hard-28',
    difficulty: 'hard',
    source: 'Mức khó - Câu 28',
    text:
      'Một dãy phố ở thị xã Sa Pa có 55 ngôi nhà đánh số tự nhiên liên tiếp có tổng là 3465. ' +
      'Trung bình cộng của 55 số nhà đó là 63.',
    options: [],
    correctOptionId: 'A',
    kind: 'boolean',
    correctBoolean: true,
    explanation:
      'Trung bình cộng bằng tổng chia cho số số hạng: 3465 : 55 = 63.',
  },
  {
    id: 'hard-29',
    difficulty: 'hard',
    source: 'Mức khó - Câu 29',
    text:
      'Khi tìm x trong biểu thức (x + 3) + (x + 6) + ... + (x + 60) = 1230, ' +
      'tổng các số chia hết cho 3 từ 3 đến 60 có 21 số hạng.',
    options: [],
    correctOptionId: 'A',
    kind: 'boolean',
    correctBoolean: false,
    explanation:
      'Các số từ 3 đến 60 cách đều 3 đơn vị tạo thành cấp số cộng: 3, 6, ..., 60. ' +
      'Số số hạng là (60 − 3) : 3 + 1 = 20, không phải 21.',
  },
  {
    id: 'hard-30',
    difficulty: 'hard',
    source: 'Mức khó - Câu 30',
    text:
      'Khi viết các số chẵn liên tiếp bắt đầu từ số 24, số lượng các số chẵn có 2 chữ số được viết trong dãy là 38 số.',
    options: [],
    correctOptionId: 'A',
    kind: 'boolean',
    correctBoolean: true,
    explanation:
      'Các số chẵn có 2 chữ số từ 24 đến 98 là một cấp số cộng công sai 2. ' +
      'Số số hạng là (98 − 24) : 2 + 1 = 38.',
  },

  // BỔ SUNG CÂU 31 – 38: TRẮC NGHIỆM NHIỀU ĐÁP ÁN ĐÚNG
  {
    id: 'hard-31',
    difficulty: 'hard',
    source: 'Mức khó - Câu 31',
    text:
      'Trường Tiểu học Cam Đường chuẩn bị 422 phần quà gồm 4 loại màu túi theo thứ tự: xanh, đỏ, tím, vàng. ' +
      'Những khẳng định nào sau đây là đúng?',
    options: [
      { id: 'A', text: 'Có 106 túi màu xanh.' },
      { id: 'B', text: 'Có 106 túi màu tím.' },
      { id: 'C', text: 'Có 105 túi màu vàng.' },
      { id: 'D', text: 'Túi quà cuối cùng có màu đỏ.' },
    ],
    correctOptionId: 'A',
    correctOptionIds: ['A', 'C', 'D'],
    kind: 'multiple',
    explanation:
      '422 : 4 = 105 dư 2 (thuộc màu xanh và đỏ). ' +
      'Do đó xanh và đỏ mỗi màu có 106 túi; tím và vàng mỗi màu có 105 túi. ' +
      'Túi thứ 422 là túi dư thứ hai, màu đỏ.',
  },
  {
    id: 'hard-32',
    difficulty: 'hard',
    source: 'Mức khó - Câu 32',
    text:
      'Xét dãy chữ LAOCAILAOCAI... (các cụm từ viết đầy đủ), biết người ta đếm được 80 chữ A. ' +
      'Những khẳng định nào sau đây đúng?',
    options: [
      { id: 'A', text: 'Dãy có tất cả 40 nhóm chữ LAOCAI.' },
      { id: 'B', text: 'Dãy có 40 chữ L.' },
      { id: 'C', text: 'Dãy có 80 chữ C.' },
      { id: 'D', text: 'Dãy có 40 chữ I.' },
    ],
    correctOptionId: 'A',
    correctOptionIds: ['A', 'B', 'D'],
    kind: 'multiple',
    explanation:
      'Mỗi cụm LAOCAI có 2 chữ A. 80 chữ A tương ứng 80 : 2 = 40 cụm LAOCAI. ' +
      'Mỗi cụm có 1 chữ L, 1 chữ C, 1 chữ I nên có 40 chữ L, 40 chữ C và 40 chữ I. ' +
      'Vì vậy A, B, D đúng; C sai.',
  },
  {
    id: 'hard-33',
    difficulty: 'hard',
    source: 'Mức khó - Câu 33',
    text:
      'Cho dãy phố tại phường Cam Đường gồm 55 nhà đánh số tự nhiên liên tiếp, tổng các số nhà bằng 3465. ' +
      'Các thông số nào sau đây là đúng?',
    options: [
      { id: 'A', text: 'Hiệu của số nhà cuối và số nhà đầu là 54.' },
      { id: 'B', text: 'Tổng của số nhà đầu và số nhà cuối là 126.' },
      { id: 'C', text: 'Số nhà đầu tiên là 36.' },
      { id: 'D', text: 'Số nhà cuối cùng là 92.' },
    ],
    correctOptionId: 'A',
    correctOptionIds: ['A', 'B', 'C'],
    kind: 'multiple',
    explanation:
      'Trung bình cộng là 3465 : 55 = 63, nên tổng số nhà đầu và cuối là 2 × 63 = 126. ' +
      'Vì có 55 số hạng nên hiệu giữa số cuối và số đầu là 54. ' +
      'Giải hệ cho ta số đầu là 36 và số cuối là 90 (không phải 92).',
  },
  {
    id: 'hard-34',
    difficulty: 'hard',
    source: 'Mức khó - Câu 34',
    text:
      'Khi viết liên tiếp các số lẻ: 13579111315... để tìm chữ số thứ 220. ' +
      'Các nhận định nào sau đây đúng?',
    options: [
      { id: 'A', text: 'Có 5 số lẻ có một chữ số.' },
      { id: 'B', text: 'Có 45 số lẻ có hai chữ số.' },
      { id: 'C', text: 'Chữ số thứ 220 thuộc số 183.' },
      { id: 'D', text: 'Chữ số thứ 220 là chữ số 8.' },
    ],
    correctOptionId: 'A',
    correctOptionIds: ['A', 'B', 'C', 'D'],
    kind: 'multiple',
    explanation:
      'Các số lẻ 1 chữ số: 1,3,5,7,9 có 5 chữ số. ' +
      'Các số lẻ 2 chữ số từ 11 đến 99 là (99 − 11) : 2 + 1 = 45 số, dùng 90 chữ số. ' +
      'Tổng 95 chữ số cho các số 1 và 2 chữ số, còn 220 − 95 = 125 chữ số cho số lẻ 3 chữ số. ' +
      '125 : 3 = 41 dư 2, nên đến số lẻ 3 chữ số thứ 41 là 181, còn dư 2 chữ số rơi vào số kế tiếp 183, ' +
      'và đó là chữ số thứ hai của số 183, tức là 8.',
  },
  {
    id: 'hard-35',
    difficulty: 'hard',
    source: 'Mức khó - Câu 35',
    text:
      'Cho cụm từ TIỂU HỌC CAM ĐƯỜNG viết liền nhau không dấu: TIEUHOCCAMDUONG... ' +
      'Những phát biểu nào sau đây đúng?',
    options: [
      { id: 'A', text: 'Mỗi cụm từ gồm có 15 chữ cái.' },
      { id: 'B', text: 'Mỗi cụm từ có 2 chữ U và 2 chữ O.' },
      { id: 'C', text: 'Chữ cái thứ 500 thuộc tiếng CAM.' },
      { id: 'D', text: 'Nếu viết 45 cụm từ thì có 90 chữ C.' },
    ],
    correctOptionId: 'A',
    correctOptionIds: ['A', 'B', 'D'],
    kind: 'multiple',
    explanation:
      'Chuỗi TIEUHOCCAMDUONG có 15 chữ cái; trong đó có 2 chữ U và 2 chữ O, 2 chữ C. ' +
      'Nếu viết 45 cụm thì có 45 × 2 = 90 chữ C. ' +
      'Chữ cái thứ 500 thực tế là chữ H thuộc tiếng HOC, không phải thuộc tiếng CAM.',
  },
  {
    id: 'hard-36',
    difficulty: 'hard',
    source: 'Mức khó - Câu 36',
    text:
      'Xét bài toán tìm x: (x + 3) + (x + 6) + (x + 9) + ... + (x + 60) = 1230. ' +
      'Những bước giải nào sau đây đúng?',
    options: [
      { id: 'A', text: 'Dãy số 3 + 6 + 9 + ... + 60 có 20 số hạng.' },
      { id: 'B', text: 'Tổng của dãy số 3 + 6 + 9 + ... + 60 bằng 630.' },
      { id: 'C', text: 'Biểu thức rút gọn thành x × 20 + 630 = 1230.' },
      { id: 'D', text: 'Giá trị tìm được là x = 25.' },
    ],
    correctOptionId: 'A',
    correctOptionIds: ['A', 'B', 'C'],
    kind: 'multiple',
    explanation:
      'Dãy 3, 6, ..., 60 là cấp số cộng công sai 3, có (60 − 3) : 3 + 1 = 20 số hạng; tổng là (3 + 60) × 20 ÷ 2 = 630. ' +
      'Tổng vế trái bằng 20x + 630 = 1230 ⇒ x = 30, nên D sai.',
  },
  {
    id: 'hard-37',
    difficulty: 'hard',
    source: 'Mức khó - Câu 37',
    text:
      'Viết liên tiếp nhóm chữ CAMDUONG thành dãy. Các kết luận nào sau đây đúng?',
    options: [
      { id: 'A', text: 'Mỗi nhóm chữ CAMDUONG có 8 chữ cái.' },
      { id: 'B', text: 'Chữ cái thứ 2024 là chữ cái cuối cùng của nhóm thứ 253.' },
      { id: 'C', text: 'Nếu trong dãy cụm từ có 35 chữ C thì cũng có 35 chữ G.' },
      { id: 'D', text: 'Chữ cái thứ 2026 là chữ M.' },
    ],
    correctOptionId: 'A',
    correctOptionIds: ['A', 'B', 'C'],
    kind: 'multiple',
    explanation:
      'CAMDUONG có 8 chữ cái. 2024 : 8 = 253 nên chữ cái thứ 2024 là chữ cuối của nhóm thứ 253. ' +
      'Mỗi nhóm có 1 chữ C và 1 chữ G; nếu có 35 chữ C thì có 35 nhóm, tức 35 chữ G. ' +
      'Chữ thứ 2026 cho 2026 : 8 = 253 dư 2 là chữ thứ hai trong nhóm, chữ A, không phải M.',
  },
  {
    id: 'hard-38',
    difficulty: 'hard',
    source: 'Mức khó - Câu 38',
    text:
      'Viết các số chẵn liên tiếp bắt đầu từ số 24 cho đến khi dùng hết 2450 chữ số. ' +
      'Những nhận định nào sau đây đúng?',
    options: [
      { id: 'A', text: 'Số lượng số chẵn có 2 chữ số được viết là 38 số.' },
      { id: 'B', text: 'Số lượng số chẵn có 3 chữ số được viết là 450 số.' },
      { id: 'C', text: 'Số chữ số dùng để viết các số chẵn có 4 chữ số là 1024 chữ số.' },
      { id: 'D', text: 'Chữ số cuối cùng viết được là chữ số 0 của số 1510.' },
    ],
    correctOptionId: 'A',
    correctOptionIds: ['A', 'B', 'C', 'D'],
    kind: 'multiple',
    explanation:
      'Các số chẵn 2 chữ số từ 24 đến 98 có (98 − 24) : 2 + 1 = 38 số, dùng 38 × 2 = 76 chữ số. ' +
      'Còn lại 2450 − 76 = 2374 chữ số cho các số chẵn có 3 và 4 chữ số.\n' +
      'Các số chẵn 3 chữ số từ 100 đến 998 có (998 − 100) : 2 + 1 = 450 số, dùng 450 × 3 = 1350 chữ số. ' +
      'Còn 2374 − 1350 = 1024 chữ số cho các số chẵn 4 chữ số, nên có 1024 : 4 = 256 số.\n' +
      'Số chẵn 4 chữ số thứ 256 kể từ 1000 là 1000 + 2 × (256 − 1) = 1510. ' +
      'Chữ số cuối cùng được viết là chữ số 0 của số 1510.',
  },

  // BỔ SUNG CÂU 39 – 44: TRẮC NGHIỆM 1 ĐÁP ÁN ĐÚNG (CHỌN MỆNH ĐỀ SAI)
  {
    id: 'hard-39',
    difficulty: 'hard',
    source: 'Mức khó - Câu 39',
    text: 'Cho dãy số: 4; 7; 10; 13; ... Khẳng định nào sau đây SAI?',
    options: [
      { id: 'A', text: 'Khoảng cách giữa hai số hạng liên tiếp là 3.' },
      {
        id: 'B',
        text: 'Từ số hạng thứ nhất đến số hạng thứ 45 có 45 khoảng cách.',
      },
      { id: 'C', text: 'Số hạng thứ 30 của dãy là 91.' },
      { id: 'D', text: 'Số hạng thứ 45 của dãy là 136.' },
    ],
    correctOptionId: 'B',
    kind: 'single',
    explanation:
      'Trong dãy có n số hạng thì chỉ có n - 1 khoảng cách. Từ số hạng thứ nhất đến số hạng thứ 45 chỉ có 45 - 1 = 44 khoảng cách, nên khẳng định B sai.',
  },
  {
    id: 'hard-40',
    difficulty: 'hard',
    source: 'Mức khó - Câu 40',
    text:
      'Cắm 175 lá cờ tại sân Trường Tiểu học Cam Đường theo thứ tự: đỏ, vàng, xanh. Khẳng định nào sau đây SAI?',
    options: [
      { id: 'A', text: 'Mỗi nhóm lặp lại gồm 3 màu cờ.' },
      { id: 'B', text: 'Chia 175 cho 3 được 58 nhóm và dư 1 lá cờ.' },
      { id: 'C', text: 'Có 58 lá cờ màu vàng và 58 lá cờ màu xanh.' },
      { id: 'D', text: 'Lá cờ thứ 175 có màu vàng.' },
    ],
    correctOptionId: 'D',
    kind: 'single',
    explanation:
      'Ta có 175 : 3 = 58 dư 1. Lá cờ thứ 175 là lá dư thứ nhất nên mang màu đầu chu kỳ, tức là màu đỏ, không phải màu vàng.',
  },
  {
    id: 'hard-41',
    difficulty: 'hard',
    source: 'Mức khó - Câu 41',
    text:
      'Viết liên tiếp cụm từ TIỂU HỌC CAM ĐƯỜNG không dấu bằng ba màu: xanh, đỏ, vàng, mỗi tiếng một màu, bắt đầu từ tiếng TIEU màu xanh. Khẳng định nào sau đây SAI?',
    options: [
      { id: 'A', text: 'Một chu kỳ lặp lại cả chữ và màu gồm 12 tiếng.' },
      { id: 'B', text: 'Một chu kỳ lặp lại gồm 45 chữ cái.' },
      { id: 'C', text: 'Tiếng thứ 3 trong chu kỳ là tiếng CAM màu vàng.' },
      { id: 'D', text: 'Chữ cái thứ 1000 là chữ C màu đỏ.' },
    ],
    correctOptionId: 'D',
    kind: 'single',
    explanation:
      'Theo thứ tự màu: TIEU xanh, HOC đỏ, CAM vàng. Chữ cái thứ 1000 thuộc tiếng CAM thứ nhất nên là chữ C màu vàng, không phải màu đỏ.',
  },
  {
    id: 'hard-42',
    difficulty: 'hard',
    source: 'Mức khó - Câu 42',
    text:
      'Xét dãy chữ TIEUHOCCAMDUONG... (viết đầy đủ). Khẳng định nào sau đây SAI?',
    options: [
      { id: 'A', text: 'Mỗi cụm từ TIEUHOCCAMDUONG có 15 chữ cái.' },
      { id: 'B', text: 'Mỗi cụm từ có 1 chữ H.' },
      { id: 'C', text: 'Nếu có 45 chữ H thì dãy có 45 cụm từ đầy đủ.' },
      { id: 'D', text: 'Nếu có 45 chữ H thì dãy có 45 chữ O.' },
    ],
    correctOptionId: 'D',
    kind: 'single',
    explanation:
      'Mỗi cụm TIEUHOCCAMDUONG có 1 chữ H nhưng có 2 chữ O (trong HOC và DUONG). Nếu có 45 cụm thì phải có 45 × 2 = 90 chữ O, nên khẳng định D sai.',
  },
  {
    id: 'hard-43',
    difficulty: 'hard',
    source: 'Mức khó - Câu 43',
    text:
      'Viết các số tự nhiên liên tiếp liền nhau: 1234567891011... Khẳng định nào sau đây SAI?',
    options: [
      { id: 'A', text: 'Các số có 1 chữ số dùng hết 9 chữ số.' },
      { id: 'B', text: 'Các số có 2 chữ số dùng hết 180 chữ số.' },
      {
        id: 'C',
        text: 'Số có 3 chữ số thứ 20 kể từ 100 là số 120.',
      },
      { id: 'D', text: 'Chữ số thứ 250 của dãy là chữ số 1.' },
    ],
    correctOptionId: 'C',
    kind: 'single',
    explanation:
      'Các số có 3 chữ số tính từ 100 là 100, 101, ..., nên số thứ 20 là 119 (không phải 120).',
  },
  {
    id: 'hard-44',
    difficulty: 'hard',
    source: 'Mức khó - Câu 44',
    text: 'Cho dãy số 2; 6; 10; 14; ... Khẳng định nào sau đây SAI?',
    options: [
      { id: 'A', text: 'Mọi số hạng trong dãy đều chia cho 4 dư 2.' },
      { id: 'B', text: 'Số 160 không thuộc dãy số trên.' },
      { id: 'C', text: 'Số 158 là số hạng thứ 40 của dãy.' },
      { id: 'D', text: 'Khoảng cách giữa hai số hạng liên tiếp là 3.' },
    ],
    correctOptionId: 'D',
    kind: 'single',
    explanation:
      'Dãy 2; 6; 10; 14; ... có công sai 4, nên khoảng cách giữa hai số hạng liên tiếp là 4, không phải 3.',
  },

  // BỔ SUNG CÂU 51 – 70: TRẮC NGHIỆM 1 ĐÁP ÁN ĐÚNG
  {
    id: 'hard-51',
    difficulty: 'hard',
    source: 'Mức khó - Câu 51',
    text: 'Cho dãy số cách đều: 3; 5; 7; 9; ... Số hạng thứ 61 của dãy là:',
    options: [
      { id: 'A', text: '120' },
      { id: 'B', text: '121' },
      { id: 'C', text: '123' },
      { id: 'D', text: '125' },
    ],
    correctOptionId: 'C',
    kind: 'single',
    explanation:
      'Công sai bằng 2. Số hạng thứ 61 là 3 + 2 × (61 - 1) = 3 + 120 = 123.',
  },
  {
    id: 'hard-52',
    difficulty: 'hard',
    source: 'Mức khó - Câu 52',
    text: 'Tổng của 40 số hạng đầu tiên trong dãy số 3; 5; 7; 9; ... bằng:',
    options: [
      { id: 'A', text: '1640' },
      { id: 'B', text: '1680' },
      { id: 'C', text: '3360' },
      { id: 'D', text: '81' },
    ],
    correctOptionId: 'B',
    kind: 'single',
    explanation:
      'Số hạng thứ 40 là 3 + 2 × (40 - 1) = 81. Tổng 40 số hạng đầu là (3 + 81) × 40 : 2 = 1680.',
  },
  {
    id: 'hard-53',
    difficulty: 'hard',
    source: 'Mức khó - Câu 53',
    text:
      'Tính tổng A = 1 + 2 + 3 + 4 + ... + 99 + 100. Giá trị của A là:',
    options: [
      { id: 'A', text: '5000' },
      { id: 'B', text: '5050' },
      { id: 'C', text: '5500' },
      { id: 'D', text: '4950' },
    ],
    correctOptionId: 'B',
    kind: 'single',
    explanation:
      'Có 100 số hạng. Tổng A = (1 + 100) × 100 : 2 = 5050.',
  },
  {
    id: 'hard-54',
    difficulty: 'hard',
    source: 'Mức khó - Câu 54',
    text: 'Cho dãy số: 1; 4; 7; 10; ... Số hạng thứ 52 của dãy là:',
    options: [
      { id: 'A', text: '153' },
      { id: 'B', text: '154' },
      { id: 'C', text: '156' },
      { id: 'D', text: '157' },
    ],
    correctOptionId: 'B',
    kind: 'single',
    explanation:
      'Công sai là 3. Số hạng thứ 52 là 1 + 3 × (52 - 1) = 154.',
  },
  {
    id: 'hard-55',
    difficulty: 'hard',
    source: 'Mức khó - Câu 55',
    text:
      'Tìm x, biết: (x + 2) + (x + 4) + (x + 6) + ... + (x + 50) = 1250. Giá trị của x là:',
    options: [
      { id: 'A', text: '24' },
      { id: 'B', text: '25' },
      { id: 'C', text: '50' },
      { id: 'D', text: '600' },
    ],
    correctOptionId: 'A',
    kind: 'single',
    explanation:
      'Các số chẵn từ 2 đến 50 có (50 - 2) : 2 + 1 = 25 số, tổng là (2 + 50) × 25 : 2 = 650. Phương trình: 25x + 650 = 1250 ⇒ x = 24.',
  },
  {
    id: 'hard-56',
    difficulty: 'hard',
    source: 'Mức khó - Câu 56',
    text:
      'Tìm x, biết: (x + 1) + (x + 3) + (x + 5) + ... + (x + 19) = 500. Giá trị của x là:',
    options: [
      { id: 'A', text: '10' },
      { id: 'B', text: '20' },
      { id: 'C', text: '40' },
      { id: 'D', text: '50' },
    ],
    correctOptionId: 'C',
    kind: 'single',
    explanation:
      'Các số lẻ từ 1 đến 19 có (19 - 1) : 2 + 1 = 10 số, tổng là (1 + 19) × 10 : 2 = 100. Phương trình: 10x + 100 = 500 ⇒ x = 40.',
  },
  {
    id: 'hard-57',
    difficulty: 'hard',
    source: 'Mức khó - Câu 57',
    text:
      'Một dãy phố có 69 nhà được đánh số tự nhiên liên tiếp. Biết tổng của 69 số nhà đó bằng 4485. Số nhà đầu tiên của dãy phố là:',
    options: [
      { id: 'A', text: '30' },
      { id: 'B', text: '31' },
      { id: 'C', text: '65' },
      { id: 'D', text: '99' },
    ],
    correctOptionId: 'B',
    kind: 'single',
    explanation:
      'Trung bình cộng là 4485 : 69 = 65 (số nhà giữa). Tổng số nhà đầu và cuối là 2 × 65 = 130. Hiệu giữa số cuối và đầu là 69 - 1 = 68. Số nhà đầu là (130 - 68) : 2 = 31.',
  },
  {
    id: 'hard-58',
    difficulty: 'hard',
    source: 'Mức khó - Câu 58',
    text:
      'Một dãy phố có 25 nhà được đánh các số lẻ liên tiếp. Biết tổng của 25 số nhà đó bằng 2875. Số nhà cuối cùng của dãy phố là:',
    options: [
      { id: 'A', text: '91' },
      { id: 'B', text: '115' },
      { id: 'C', text: '139' },
      { id: 'D', text: '141' },
    ],
    correctOptionId: 'C',
    kind: 'single',
    explanation:
      'Trung bình cộng là 2875 : 25 = 115. Tổng số nhà đầu và cuối là 230. Vì các số lẻ liên tiếp cách nhau 2, hiệu số cuối và đầu là 2 × (25 - 1) = 48. Số nhà cuối là (230 + 48) : 2 = 139.',
  },
  {
    id: 'hard-59',
    difficulty: 'hard',
    source: 'Mức khó - Câu 59',
    text:
      'Người ta viết các chữ cái T, H, A, N, H, C, O, N, G liên tiếp thành dãy THANHCONGTHANHCONG... gồm 1025 chữ cái. Tô màu các chữ cái theo thứ tự đỏ, xanh, đen. Chữ cái cuối cùng của dãy có màu gì?',
    options: [
      { id: 'A', text: 'Đỏ' },
      { id: 'B', text: 'Xanh' },
      { id: 'C', text: 'Đen' },
      { id: 'D', text: 'Vàng' },
    ],
    correctOptionId: 'B',
    kind: 'single',
    explanation:
      'Chu kỳ màu có 3 màu: đỏ, xanh, đen. 1025 : 3 = 341 dư 2. Sau 341 chu kỳ, chữ cuối là màu đen; 2 chữ tiếp theo là đỏ rồi xanh, nên chữ cái thứ 1025 có màu xanh.',
  },
  {
    id: 'hard-60',
    difficulty: 'hard',
    source: 'Mức khó - Câu 60',
    text:
      'Viết liền nhau các câu CHÁU NGOAN BÁC HỒ thành dãy không dấu: CHAUNGOANBACHOCHAUNGOANBACHO... Chữ cái thứ 200 trong dãy là chữ cái nào?',
    options: [
      { id: 'A', text: 'Chữ C' },
      { id: 'B', text: 'Chữ H' },
      { id: 'C', text: 'Chữ A' },
      { id: 'D', text: 'Chữ U' },
    ],
    correctOptionId: 'D',
    kind: 'single',
    explanation:
      'Mỗi cụm CHAUNGOANBACHO có 14 chữ cái. 200 : 14 = 14 dư 4. Chữ cái thứ 4 trong cụm CHAUNGOANBACHO là U (C-H-A-U), nên chữ cái thứ 200 là chữ U.',
  },
  {
    id: 'hard-61',
    difficulty: 'hard',
    source: 'Mức khó - Câu 61',
    text:
      'Khi viết được 150 câu CHÁU NGOAN BÁC HỒ liên tiếp, chữ cái H được viết tất cả bao nhiêu lần?',
    options: [
      { id: 'A', text: '150 lần' },
      { id: 'B', text: '300 lần' },
      { id: 'C', text: '450 lần' },
      { id: 'D', text: '600 lần' },
    ],
    correctOptionId: 'B',
    kind: 'single',
    explanation:
      'Mỗi câu CHÁU NGOAN BÁC HỒ có 2 chữ H (trong CHÁU và HỒ). Viết 150 câu có 2 × 150 = 300 chữ H.',
  },
  {
    id: 'hard-62',
    difficulty: 'hard',
    source: 'Mức khó - Câu 62',
    text:
      'Viết các chữ cái H, O, C, S, I, N, H liên tiếp bằng ba bút màu xanh, đỏ, vàng, mỗi tiếng một màu, bắt đầu từ tiếng HỌC màu xanh. Chữ cái thứ 1005 là chữ nào và màu gì?',
    options: [
      { id: 'A', text: 'Chữ S màu vàng' },
      { id: 'B', text: 'Chữ S màu xanh' },
      { id: 'C', text: 'Chữ H màu đỏ' },
      { id: 'D', text: 'Chữ I màu vàng' },
    ],
    correctOptionId: 'A',
    kind: 'single',
    explanation:
      'Chu kỳ màu và chữ gồm 6 tiếng (HOC xanh, SINH đỏ, HOC vàng, SINH xanh, HOC đỏ, SINH vàng), ứng với 21 chữ cái. 1005 : 21 = 47 dư 18. Chữ thứ 18 thuộc tiếng thứ 6 (SINH màu vàng) và là chữ đầu tiên của tiếng đó, tức chữ S màu vàng.',
  },
  {
    id: 'hard-63',
    difficulty: 'hard',
    source: 'Mức khó - Câu 63',
    text:
      'Viết các chữ cái V, I, E, T, N, A, M liên tiếp bằng ba bút màu xanh, đỏ, vàng, mỗi tiếng một màu, bắt đầu từ tiếng VIET màu xanh. Chữ cái thứ 2019 có màu gì?',
    options: [
      { id: 'A', text: 'Màu xanh' },
      { id: 'B', text: 'Màu đỏ' },
      { id: 'C', text: 'Màu vàng' },
      { id: 'D', text: 'Màu tím' },
    ],
    correctOptionId: 'A',
    kind: 'single',
    explanation:
      'Chu kỳ gồm 6 tiếng (VIET xanh, NAM đỏ, VIET vàng, NAM xanh, VIET đỏ, NAM vàng) với 21 chữ cái. 2019 : 21 = 96 dư 3. Dư 3 chữ cái nên rơi vào chữ cái thứ 3 của tiếng đầu (VIET màu xanh), là chữ E màu xanh.',
  },
  {
    id: 'hard-64',
    difficulty: 'hard',
    source: 'Mức khó - Câu 64',
    text:
      'Viết các nhóm chữ CHĂM HỌC CHĂM LÀM liền nhau thành dãy không dấu: CHAMHOCCHAMLAM... Chữ cái thứ 2020 trong dãy là chữ gì?',
    options: [
      { id: 'A', text: 'Chữ C' },
      { id: 'B', text: 'Chữ H' },
      { id: 'C', text: 'Chữ A' },
      { id: 'D', text: 'Chữ M' },
    ],
    correctOptionId: 'D',
    kind: 'single',
    explanation:
      'Mỗi nhóm CHAMHOCCHAMLAM có 14 chữ cái. 2020 : 14 = 144 dư 4. 4 chữ đầu nhóm là C, H, A, M, nên chữ cái thứ 2020 là chữ M.',
  },
  {
    id: 'hard-65',
    difficulty: 'hard',
    source: 'Mức khó - Câu 65',
    text:
      'Trong dãy chữ CHAMHOCCHAMLAM... (các nhóm viết đầy đủ), nếu người ta đếm được có 60 chữ H thì có bao nhiêu chữ A?',
    options: [
      { id: 'A', text: '20 chữ' },
      { id: 'B', text: '40 chữ' },
      { id: 'C', text: '60 chữ' },
      { id: 'D', text: '80 chữ' },
    ],
    correctOptionId: 'C',
    kind: 'single',
    explanation:
      'Mỗi nhóm CHAMHOCCHAMLAM có 3 chữ H và 3 chữ A. 60 chữ H tương ứng 60 : 3 = 20 nhóm, nên cũng có 20 × 3 = 60 chữ A.',
  },
  {
    id: 'hard-66',
    difficulty: 'hard',
    source: 'Mức khó - Câu 66',
    text:
      'Viết liên tiếp nhóm chữ CAMDUONG thành dãy. Chữ cái thứ 2000 của dãy là chữ gì?',
    options: [
      { id: 'A', text: 'Chữ H' },
      { id: 'B', text: 'Chữ A' },
      { id: 'C', text: 'Chữ O' },
      { id: 'D', text: 'Chữ G' },
    ],
    correctOptionId: 'D',
    kind: 'single',
    explanation:
      'Nhóm CAMDUONG có 8 chữ cái. 2000 : 8 = 250 (chia hết), nên chữ cái thứ 2000 là chữ cuối của nhóm thứ 250, tức chữ G.',
  },
  {
    id: 'hard-67',
    difficulty: 'hard',
    source: 'Mức khó - Câu 67',
    text:
      'Cho 253 viên bi vào hộp theo thứ tự: vàng, xanh, đỏ, tím, hồng. Viên bi cuối cùng bỏ vào hộp có màu gì?',
    options: [
      { id: 'A', text: 'Vàng' },
      { id: 'B', text: 'Xanh' },
      { id: 'C', text: 'Đỏ' },
      { id: 'D', text: 'Tím' },
    ],
    correctOptionId: 'C',
    kind: 'single',
    explanation:
      'Mỗi nhóm có 5 màu. 253 : 5 = 50 dư 3. Ba viên dư theo thứ tự vàng, xanh, đỏ nên viên cuối cùng là màu đỏ.',
  },
  {
    id: 'hard-68',
    difficulty: 'hard',
    source: 'Mức khó - Câu 68',
    text:
      'Cắm liên tiếp các lá cờ theo thứ tự: cam, xanh lá, trắng. Nếu cắm tất cả 160 lá cờ thì có bao nhiêu lá cờ màu cam?',
    options: [
      { id: 'A', text: '53 lá' },
      { id: 'B', text: '54 lá' },
      { id: 'C', text: '55 lá' },
      { id: 'D', text: '52 lá' },
    ],
    correctOptionId: 'B',
    kind: 'single',
    explanation:
      '160 : 3 = 53 dư 1. Có 53 nhóm đủ 1 lá cam, và 1 lá dư đầu tiên cũng là màu cam. Vậy có 53 + 1 = 54 lá cờ màu cam.',
  },
  {
    id: 'hard-69',
    difficulty: 'hard',
    source: 'Mức khó - Câu 69',
    text:
      'Viết liên tiếp cụm từ THẦN ĐỒNG ĐẤT VIỆT thành dãy không dấu: THANDONGDATVIET... Chữ cái thứ 352 của dãy thuộc từ nào?',
    options: [
      { id: 'A', text: 'THẦN' },
      { id: 'B', text: 'ĐỒNG' },
      { id: 'C', text: 'ĐẤT' },
      { id: 'D', text: 'VIỆT' },
    ],
    correctOptionId: 'B',
    kind: 'single',
    explanation:
      'Mỗi cụm THANDONGDATVIET có 15 chữ cái. 352 : 15 = 23 dư 7. 7 chữ đầu là T-H-A-N-D-O-N, nên chữ thứ 7 thuộc từ DONG (ĐỒNG).',
  },
  {
    id: 'hard-70',
    difficulty: 'hard',
    source: 'Mức khó - Câu 70',
    text:
      'Viết các số tự nhiên liên tiếp liền nhau: 1234567891011121314... Chữ số thứ 204 của số này là chữ số mấy?',
    options: [
      { id: 'A', text: '1' },
      { id: 'B', text: '0' },
      { id: 'C', text: '4' },
      { id: 'D', text: '5' },
    ],
    correctOptionId: 'C',
    kind: 'single',
    explanation:
      'Các số 1 chữ số dùng 9 chữ số; các số 2 chữ số dùng 90 × 2 = 180 chữ số. Còn 204 - 9 - 180 = 15 chữ số cho các số 3 chữ số, viết được 15 : 3 = 5 số: 100, 101, 102, 103, 104. Chữ số thứ 204 là chữ số cuối của 104, tức là 4.',
  },
]