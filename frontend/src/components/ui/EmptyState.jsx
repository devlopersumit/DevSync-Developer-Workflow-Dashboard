import { cn } from '../../lib/utils'

const EmptyState = ({ 
  icon: Icon, 
  title, 
  description, 
  action, 
  className 
}) => {
  return (
    <div className={cn('flex flex-col items-center justify-center py-12 px-4 text-center', className)}>
      {Icon && (
        <div className="mb-4 rounded-full bg-gray-100 p-3">
          <Icon className="h-8 w-8 text-gray-400" />
        </div>
      )}
      
      <h3 className="mb-2 text-lg font-medium text-gray-900">
        {title}
      </h3>
      
      {description && (
        <p className="mb-6 max-w-sm text-sm text-gray-600">
          {description}
        </p>
      )}
      
      {action && (
        <div className="flex justify-center">
          {action}
        </div>
      )}
    </div>
  )
}

export default EmptyState
