import React, { useState } from 'react';
import { EditorState, convertToRaw } from 'draft-js';
import Editor from 'draft-js-plugins-editor';
import createToolbarPlugin from 'draft-js-static-toolbar-plugin';
import 'draft-js/dist/Draft.css';
import 'draft-js-static-toolbar-plugin/lib/plugin.css';

const toolbarPlugin = createToolbarPlugin();
const { Toolbar } = toolbarPlugin;

const RichTextEditor: React.FC = () => {
  const [editorState, setEditorState] = useState(() => EditorState.createEmpty());

  const handleEditorChange = (state: EditorState) => {
    setEditorState(state);
  };

  const handleSave = () => {
    const content = editorState.getCurrentContent();
    const rawContent = convertToRaw(content);
    console.log('Saved content:', rawContent);
  };

  return (
    <div className="rich-text-editor">
      <Toolbar />
      <Editor
        editorState={editorState}
        onChange={handleEditorChange}
        plugins={[toolbarPlugin]}
        ariaLabel="Rich Text Editor"
      />
      <button onClick={handleSave} className="bg-blue-500 text-white p-2 mt-2 rounded">Save</button>
    </div>
  );
};

export default RichTextEditor;