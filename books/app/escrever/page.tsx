"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useBooks } from "../context/BooksContext";

const COVER_COLORS = [
  "#8B5CF6", "#EC4899", "#F59E0B", "#10B981",
  "#3B82F6", "#EF4444", "#6366F1", "#14B8A6",
];

export default function EscreverPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editId = searchParams.get("id");
  const { addBook, updateBook, getBook } = useBooks();

  const existingBook = editId ? getBook(editId) : undefined;

  const [title, setTitle] = useState(existingBook?.title ?? "");
  const [author, setAuthor] = useState(existingBook?.author ?? "");
  const [description, setDescription] = useState(existingBook?.description ?? "");
  const [content, setContent] = useState(existingBook?.content ?? "");
  const [coverColor, setCoverColor] = useState(existingBook?.coverColor ?? COVER_COLORS[0]);
  const [saving, setSaving] = useState(false);

  function handleSave() {
    if (!title.trim() || !author.trim()) return;

    setSaving(true);

    if (editId) {
      updateBook(editId, { title, author, description, content, coverColor });
    } else {
      addBook({ title, author, description, content, coverColor });
    }

    setTimeout(() => router.push("/"), 300);
  }

  return (
    <div className="fade-in max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">
        {editId ? "Editar Livro" : "Escrever Novo Livro"} ✏️
      </h1>

      <div className="space-y-6">
        {/* Informações do livro */}
        <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
          <h2 className="font-semibold text-lg">Informações</h2>

          <div>
            <label className="block text-sm font-medium text-muted mb-1">
              Título *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="O título do seu livro"
              className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-accent focus:ring-1 focus:ring-accent outline-none transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-muted mb-1">
              Autor *
            </label>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Seu nome ou pseudônimo"
              className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-accent focus:ring-1 focus:ring-accent outline-none transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-muted mb-1">
              Descrição
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Uma breve sinopse do livro..."
              rows={3}
              className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-accent focus:ring-1 focus:ring-accent outline-none transition resize-none"
            />
          </div>

          {/* Cor da capa */}
          <div>
            <label className="block text-sm font-medium text-muted mb-2">
              Cor da capa
            </label>
            <div className="flex gap-2">
              {COVER_COLORS.map((color) => (
                <button
                  key={color}
                  onClick={() => setCoverColor(color)}
                  className={`w-8 h-8 rounded-full transition-transform ${
                    coverColor === color
                      ? "ring-2 ring-offset-2 ring-accent scale-110"
                      : "hover:scale-105"
                  }`}
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Editor de conteúdo */}
        <div className="bg-card border border-border rounded-2xl p-6">
          <h2 className="font-semibold text-lg mb-3">Conteúdo do Livro</h2>
          <p className="text-muted text-sm mb-4">
            Escreva o conteúdo do seu livro abaixo. Use parágrafos para organizar o texto.
          </p>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Era uma vez..."
            className="book-editor w-full px-4 py-4 rounded-xl bg-background border border-border focus:border-accent focus:ring-1 focus:ring-accent outline-none transition resize-y"
            rows={20}
          />
          <div className="text-right text-sm text-muted mt-2">
            {content.length} caracteres · ~{Math.ceil(content.split(/\s+/).filter(Boolean).length / 250)} min de leitura
          </div>
        </div>

        {/* Botões */}
        <div className="flex gap-3 justify-end pb-8">
          <button
            onClick={() => router.push("/")}
            className="px-6 py-3 rounded-full border border-border hover:bg-foreground/5 transition-colors font-medium"
          >
            Cancelar
          </button>
          <button
            onClick={handleSave}
            disabled={!title.trim() || !author.trim() || saving}
            className="px-8 py-3 rounded-full bg-accent hover:bg-accent-hover text-white font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving ? "Salvando..." : editId ? "Salvar alterações" : "Publicar livro"}
          </button>
        </div>
      </div>
    </div>
  );
}
