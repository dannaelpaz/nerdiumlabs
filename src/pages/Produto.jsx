import { useContext, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { SupabaseContext } from '../lib/supabaseContext';

export default function Produto() {
  const { id } = useParams();
  const supabase = useContext(SupabaseContext);
  const [produto, setProduto] = useState(null);
  const [estado, setEstado] = useState('carregando');

  useEffect(() => {
    let ativo = true;
    setEstado('carregando');
    supabase
      .from('produtos')
      .select('*')
      .eq('id', id)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!ativo) return;
        if (error || !data) {
          setEstado('nao-encontrado');
          return;
        }
        setProduto(data);
        setEstado('ok');
      });
    return () => {
      ativo = false;
    };
  }, [id, supabase]);

  if (estado === 'carregando') {
    return <p className="text-gray-400">Carregando produto…</p>;
  }

  if (estado === 'nao-encontrado') {
    return (
      <section className="space-y-4">
        <h2 className="text-3xl font-semibold text-purple-400">Produto não encontrado</h2>
        <Link to="/produtos" className="text-purple-300 underline">Voltar ao catálogo</Link>
      </section>
    );
  }

  return (
    <section className="max-w-3xl mx-auto space-y-6">
      <Link to="/produtos" className="text-purple-300 underline">← Voltar ao catálogo</Link>
      {produto.imagem && (
        <img src={produto.imagem} alt={produto.nome} className="w-full max-h-96 object-cover rounded-xl" />
      )}
      <h2 className="text-3xl font-bold text-purple-300">{produto.nome}</h2>
      {produto.preco && <p className="text-xl">{produto.preco}</p>}
      {produto.descricao && <p className="text-gray-300 whitespace-pre-line">{produto.descricao}</p>}
      {produto.link_compra && (
        <a
          href={produto.link_compra}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded"
        >
          Comprar
        </a>
      )}
    </section>
  );
}
