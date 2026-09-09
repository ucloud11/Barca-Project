import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useEffect } from 'react';  // ← 添加这行
import Button from '../../components/common/Button';

interface FieldConfig {
  name: string;
  label: string;
  type?: 'text' | 'number' | 'textarea' | 'select' | 'checkbox' | 'date'| 'ability'; // 新增 ability 类型
  options?: { value: string; label: string }[];
  required?: boolean;
  placeholder?: string;
}

interface AdminFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => Promise<void>;
  schema: z.ZodObject<any>;
  defaultValues: Record<string, any>;
  fields: FieldConfig[];
  title: string;
  isEdit?: boolean;
}

export function AdminFormModal({
  isOpen,
  onClose,
  onSubmit,
  schema,
  defaultValues,
  fields,
  title,
  isEdit = false,
}: AdminFormModalProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues,
  });

  // 🔥 关键：当弹窗打开或 defaultValues 变化时，重置表单
  useEffect(() => {
    if (isOpen) {
      reset(defaultValues);
    }
  }, [isOpen, defaultValues, reset]);

  if (!isOpen) return null;

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleFormSubmit = async (data: any) => {
    try {
      await onSubmit(data);
      reset();
      onClose();
    } catch (error) {
      console.error('提交失败:', error);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-xl shadow-lg max-w-lg w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-heading font-bold text-gray-900">
            {isEdit ? `编辑${title}` : `添加${title}`}
          </h2>
        </div>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="p-6 space-y-4">
          {fields.map((field) => {
            const error = errors[field.name];
            const id = `field-${field.name}`;

            return (
              <div key={field.name}>
                <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">
                  {field.label}
                  {field.required && <span className="text-red-500 ml-1">*</span>}
                </label>

                {field.type === 'textarea' ? (
                  <textarea
                    id={id}
                    {...register(field.name)}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-barca-blue focus:border-transparent outline-none"
                    placeholder={field.placeholder}
                  />
                ) : field.type === 'select' ? (
                  <select
                    id={id}
                    {...register(field.name)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-barca-blue focus:border-transparent outline-none"
                  >
                    <option value="">请选择</option>
                    {field.options?.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                ) : field.type === 'checkbox' ? (
                  <input
                    id={id}
                    type="checkbox"
                    {...register(field.name)}
                    className="w-4 h-4 text-barca-blue border-gray-300 rounded focus:ring-barca-blue"
                  />
                ) : field.type === 'ability' ? (
                  // 新增：能力雷达编辑
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs text-gray-500">速度</label>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        {...register(`${field.name}.speed`)}
                        className="w-full"
                      />
                      <span className="text-sm font-medium ml-2">
                        {watch(`${field.name}.speed`) || 50}
                      </span>
                    </div>
                    <div>
                      <label className="text-xs text-gray-500">射门</label>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        {...register(`${field.name}.shooting`)}
                        className="w-full"
                      />
                      <span className="text-sm font-medium ml-2">
                        {watch(`${field.name}.shooting`) || 50}
                      </span>
                    </div>
                    <div>
                      <label className="text-xs text-gray-500">传球</label>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        {...register(`${field.name}.passing`)}
                        className="w-full"
                      />
                      <span className="text-sm font-medium ml-2">
                        {watch(`${field.name}.passing`) || 50}
                      </span>
                    </div>
                    <div>
                      <label className="text-xs text-gray-500">盘带</label>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        {...register(`${field.name}.dribbling`)}
                        className="w-full"
                      />
                      <span className="text-sm font-medium ml-2">
                        {watch(`${field.name}.dribbling`) || 50}
                      </span>
                    </div>
                    <div>
                      <label className="text-xs text-gray-500">防守</label>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        {...register(`${field.name}.defending`)}
                        className="w-full"
                      />
                      <span className="text-sm font-medium ml-2">
                        {watch(`${field.name}.defending`) || 50}
                      </span>
                    </div>
                    <div>
                      <label className="text-xs text-gray-500">身体</label>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        {...register(`${field.name}.physical`)}
                        className="w-full"
                      />
                      <span className="text-sm font-medium ml-2">
                        {watch(`${field.name}.physical`) || 50}
                      </span>
                    </div>
                  </div>
                ) : (
                  <input
                    id={id}
                    type={field.type || 'text'}
                    {...register(field.name)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-barca-blue focus:border-transparent outline-none"
                    placeholder={field.placeholder}
                  />
                )}

                {error && (
                  <p className="text-red-500 text-xs mt-1">
                    {error.message as string}
                  </p>
                )}
              </div>
            );
          })}

          <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
            <Button variant="ghost" onClick={handleClose} type="button">
              取消
            </Button>
            <Button variant="primary" type="submit" isLoading={isSubmitting}>
              {isEdit ? '保存修改' : '添加'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}