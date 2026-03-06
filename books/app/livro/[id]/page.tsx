"use client";

import { useParams, useRouter } from "next/navigation";
import { useBooks } from "../../context/BooksContext";
import Link from "next/link";

export default function LivroPage() {
  const params = useParams();
  const router = useRouter();
  const { getBook } = useBooks();

  const book = getBook(params.id as string);

  if (!book) {
    return (
      <div className="fade-in text-center py-20">
        <p className="text-6xl mb-4">📖</p>
        <h1 className="text-2xl font-bold mb-2">Livro não encontrado</h1>
        <p className="text-muted mb-6">
          Este livro pode ter sido removido ou o link está incorreto.
        </p>
        <Link
          href="/"
          className="inline-block bg-accent hover:bg-accent-hover text-white px-6 py-3 rounded-full font-medium transition-colors"
        >
          Voltar à biblioteca
        </Link>
      </div>
    );
  }

  const paragraphs = book.content
    .split("\n")
    .filter((p) => p.trim().length > 0);

  const wordCount = book.content.split(/\s+/).filter(Boolean).length;
  const readingTime = Math.ceil(wordCount / 250);

  return (
    <div className="fade-in max-w-3xl mx-auto">
      {/* Header com capa */}
      <div
        className="rounded-2xl p-8 mb-8 text-white"
        style={{ backgroundColor: book.coverColor }}
      >
        <button
          onClick={() => router.back()}
          className="text-white/70 hover:text-white mb-4 inline-flex items-center gap-1 text-sm transition-colors"
        >
          ← Voltar
        </button>
        <h1 className="text-4xl font-bold mb-2">{book.title}</h1>
        <p className="text-white/80 text-lg">por {book.author}</p>
        {book.description && (
          <p className="text-white/70 mt-3 text-sm max-w-lg">
            {book.description}
          </p>
        )}
        <div className="flex gap-4 mt-4 text-white/60 text-sm">
          <span>{wordCount} palavras</span>
          <span>·</span>
          <span>~{readingTime} min de leitura</span>
          <span>·</span>
          <span>
            Publicado em{" "}
            {new Date(book.createdAt).toLocaleDateString("pt-BR")}
          </span>
        </div>
      </div>

      {/* Conteúdo do livro */}
      <article className="bg-card border border-border rounded-2xl p-8 mb-8">
        {paragraphs.length > 0 ? (
          <div className="prose prose-lg dark:prose-invert max-w-none">
            {paragraphs.map((paragraph, i) => (
              <p key={i} className="mb-4 leading-relaxed text-lg">
                {paragraph}
              </p>
            ))}
          </div>
        ) : (
          <p className="text-muted text-center py-12">
            Este livro ainda não tem conteúdo.
          </p>
        )}
      </article>

      {/* Ações */}
      <div className="flex gap-3 justify-center pb-8">
        <Link
          href="/"
          className="px-6 py-3 rounded-full border border-border hover:bg-foreground/5 transition-colors font-medium"
        >
          Voltar à biblioteca
        </Link>
        <Link
          href={`/escrever?id=${book.id}`}
          className="px-6 py-3 rounded-full bg-accent hover:bg-accent-hover text-white font-medium transition-colors"
        >
          Editar livro
        </Link>
      </div>
    </div>
  );
}
