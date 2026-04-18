export default function PageContainer({ children }) {
  return (
    <div className="flex-1 overflow-auto bg-gray-50 p-8">
      {children}
    </div>
  )
}
