export default function Dashboard() {
  return (
    <div className="max-w-6xl mx-auto py-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>
      
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 mb-8">
        <div className="p-6 bg-white border border-gray-200 rounded-lg shadow">
          <h3 className="text-gray-500 text-sm font-medium">Total de Produtos</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">0</p>
        </div>
        <div className="p-6 bg-white border border-gray-200 rounded-lg shadow">
          <h3 className="text-gray-500 text-sm font-medium">Total de Pedidos</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">0</p>
        </div>
        <div className="p-6 bg-white border border-gray-200 rounded-lg shadow">
          <h3 className="text-gray-500 text-sm font-medium">Faturamento</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">R$ 0,00</p>
        </div>
      </div>

      <div className="p-6 bg-white border border-gray-200 rounded-lg shadow">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Bem-vindo!</h2>
        <p className="text-gray-600">
          Use o menu lateral para navegar entre as páginas da aplicação.
        </p>
      </div>
    </div>
  );
}
