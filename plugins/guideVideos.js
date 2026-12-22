import path from 'node:path';
import videos from '../src/data/guideVideos.json';

// Insert after the introduction, without modifying generated Markdown, raw guides or skill exports.
export default function guideVideos() {
  return (tree, file) => {
    const id = file.path?.split(path.sep + 'docs' + path.sep).pop()?.replace(/\.mdx?$/, '');
    const video = videos[id];
    if (!video) return;

    const index = tree.children.findIndex(node =>
      node.type === 'paragraph' || (node.type === 'heading' && node.depth > 1),
    );
    if (index < 0) throw new Error(`No introduction in ${id}`);
    const afterIntro = tree.children[index].type === 'paragraph' ? index + 1 : index;
    tree.children.splice(afterIntro, 0, {
      type: 'mdxJsxFlowElement',
      name: 'GuideVideo',
      attributes: Object.entries(video).map(([name, value]) => ({
        type: 'mdxJsxAttribute', name, value,
      })),
      children: [],
    });
  };
}
