import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { Metadata } from "next";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { markdownComponents } from "@/lib/markdownComponents";
import PageHeader from "@/components/ui/PageHeader";

const { data, content } = matter(
  fs.readFileSync(path.join(process.cwd(), "src/content/legal/privacy.md"), "utf-8")
);

export const metadata: Metadata = {
  title: `${data.title} | DonsNote`,
  description: data.description,
};

export default function PrivacyPage() {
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
