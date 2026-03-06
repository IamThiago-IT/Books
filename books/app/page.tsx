"use client";

import { useBooks } from "./context/BooksContext";
import Link from "next/link";

export default function Home() {
  const { books, deleteBook } = useBooks();

  return (
    <div className="fade-in">
      <section className="text-center py-12">
        <h1 className="text-4xl font-bold tracking-tight mb-4">
          Sua história merece ser contada ✍️
        </h1>
        <p className="text-muted text-lg max-w-xl mx-auto mb-8">
          Escreva, edite e compartilhe seus livros. Comece agora mesmo — é
          simples e gratuito.
        </p>
        <Link
          href="/escrever"
          className="inline-block bg-accent hover:bg-accent-hover text-white px-8 py-3 rounded-full text-base font-medium transition-colors"
        >
          Começar a escrever
        </Link>
      </section>

      {books.length === 0 ? (
        <div className="text-center py-20 text-muted">
          <p className="text-6xl mb-4">📚</p>
          <p className="text-xl">Nenhum livro ainda.</p>
          <p>Clique em &quot;Novo Livro&quot; para começar!</p>
        </div>
      ) : (
        <>
          <h2 className="text-2xl font-semibold mb-6">
            Livros publicados ({books.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {books.map((book) => (
              <div
                key={book.id}
                className="bg-card rounded-2xl border border-border overflow-hidden hover:shadow-lg transition-shadow group"
              >
                {/* Capa colorida */}
                <div
                  className="h-40 flex items-center justify-center"
                  style={{ backgroundColor: book.coverColor }}
                >
                  <span className="text-white text-5xl font-bold opacity-30 select-none">
                    {book.title.charAt(0).toUpperCase()}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="font-semibold text-lg truncate">{book.title}</h3>
                  <p className="text-muted text-sm mt-1">por {book.author}</p>
                  {book.description && (
                    <p className="text-muted text-sm mt-2 line-clamp-2">
                      {book.description}
                    </p>
                  )}
                  <div className="flex gap-2 mt-4">
                    <Link
                      href={`/livro/${book.id}`}
                      className="flex-1 text-center bg-accent/10 text-accent hover:bg-accent/20 py-2 rounded-lg text-sm font-medium transition-colors"
                    >
                      Ler
                    </Link>
                    <Link
                      href={`/escrever?id=${book.id}`}
                      className="flex-1 text-center bg-foreground/5 hover:bg-foreground/10 py-2 rounded-lg text-sm font-medium transition-colors"
                    >
                      Editar
                    </Link>
                    <button
                      onClick={() => {
                        if (confirm("Tem certeza que deseja excluir este livro?")) {
                          deleteBook(book.id);
                        }
                      }}
                      className="px-3 py-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950 rounded-lg text-sm transition-colors"
                      title="Excluir"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
