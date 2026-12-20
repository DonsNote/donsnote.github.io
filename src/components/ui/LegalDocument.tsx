import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { Metadata } from "next";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { markdownComponents } from "@/lib/markdownComponents";
import PageHeader from "@/components/ui/PageHeader";

function readLegal(name: string) {
  return matter(
    fs.readFileSync(path.join(process.cwd(), `src/content/legal/${name}.md`), "utf-8")
  );
}

export function legalMetadata(name: string): Metadata {
  const { data } = readLegal(name);
  return { title: `${data.title} | DonsNote`, description: data.description };
}

export default function LegalDocument({ name }: { name: string }) {
  const { data, content } = readLegal(name);
  return (
    <div className="max-w-3xl mx-auto px-6 py-16 space-y-8">
      <PageHeader title={data.title} subtitle={data.description} />
      <div className="prose">
        <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
          {content}
        </ReactMarkdown>
      </div>
    </div>
  );
}
