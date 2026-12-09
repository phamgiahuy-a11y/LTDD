export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  return /^(0|\+84)\d{8,10}$/.test(phone.replace(/\s+/g, ''));
}

export interface PasswordStrength {
  score: 0 | 1 | 2 | 3;
  label: string;
  barClass: string;
  textClass: string;
}

export function getPasswordStrength(password: string): PasswordStrength {
  if (!password) {
    return { score: 0, label: '', barClass: 'bg-gray-200', textClass: 'text-gray-400' };
  }
  let points = 0;
  if (password.length >= 6) points += 1;
  if (password.length >= 8 && /[A-Z]/.test(password) && /[a-z]/.test(password)) points += 1;
  if (/\d/.test(password) && /[^A-Za-z0-9]/.test(password)) points += 1;

  if (points <= 1) {
    return { score: 1, label: 'Yếu', barClass: 'bg-red-500', textClass: 'text-red-500' };
  }
  if (points === 2) {
    return { score: 2, label: 'Trung bình', barClass: 'bg-amber-500', textClass: 'text-amber-600' };
  }
  return { score: 3, label: 'Mạnh', barClass: 'bg-green-500', textClass: 'text-green-600' };
}

export function isEmailNotConfirmedError(error: unknown): boolean {
  const msg = extractErrorMessage(error).toLowerCase();
  return msg.includes('email not confirmed');
}

export function translateAuthError(error: unknown): string {
  const raw = extractErrorMessage(error);
  const msg = raw.toLowerCase();

  if (msg.includes('invalid login credentials')) {
    return 'Email hoặc mật khẩu không chính xác.';
  }
  if (msg.includes('email not confirmed')) {
    return 'Tài khoản chưa xác nhận email. Vui lòng kiểm tra hộp thư đến hoặc mục Spam.';
  }
  if (msg.includes('user already registered') || msg.includes('already been registered')) {
    return 'Email này đã được đăng ký. Vui lòng đăng nhập.';
  }
  if (msg.includes('password should be at least')) {
    return 'Mật khẩu phải có ít nhất 6 ký tự.';
  }
  if (msg.includes('unable to validate email address') || msg.includes('invalid email')) {
    return 'Địa chỉ email không hợp lệ.';
  }
  if (msg.includes('rate limit') || msg.includes('only request this after')) {
    return 'Bạn thao tác quá nhanh. Vui lòng chờ một chút rồi thử lại.';
  }
  if (msg.includes('same password') || msg.includes('different from the old password')) {
    return 'Mật khẩu mới phải khác mật khẩu hiện tại.';
  }
  if (msg.includes('failed to fetch') || msg.includes('network')) {
    return 'Không thể kết nối máy chủ. Vui lòng kiểm tra kết nối mạng.';
  }

  return raw || 'Đã có lỗi xảy ra. Vui lòng thử lại.';
}

function extractErrorMessage(error: unknown): string {
  if (typeof error === 'string') return error;
  if (error && typeof error === 'object' && 'message' in error) {
    const m = (error as { message?: unknown }).message;
    if (typeof m === 'string') return m;
  }
  return '';
}
