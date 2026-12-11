/**
 * @file
 * TinyMCE List style plugin.
 */
(function () {

  'use strict';

  tinymce.PluginManager.add('liststyle', function(editor, _url) {
    editor.on('PreInit', function () {
      editor.parser.addAttributeFilter('data-list-style', function (nodes) {
        for (const node of nodes) {
          let attrValue = node.attr('data-list-style');
          let otherStyles = node.attr('style');
          let listStyle = 'list-style-type: ' + attrValue + ';';
          if (typeof otherStyles === 'undefined') {
            node.attr('style', listStyle);
          }
          else {
            node.attr('style', listStyle + otherStyles);
          }
          node.attr('data-list-style', null);
        }
      });
      editor.serializer.addAttributeFilter('style', function (nodes) {
        for (const node of nodes) {
          if (node.name !== 'ul' && node.name !== 'ol') {
            continue;
          }
          let styles = node.attr('style');
          let stylesArr = styles.split(';');
          let remainder = '';
          for (const style of stylesArr) {
            if (!style) {
              continue;
            }
            let keyVal = style.split(':');
            if (keyVal[0].trim() === 'list-style-type') {
              node.attr('data-list-style', keyVal[1].trim());
            }
            else {
              remainder += style + ';';
            }
          }
          if (remainder) {
            node.attr('style', remainder.trim());
          }
          else {
            node.attr('style', null);
          }
        }
      });
    });
  });

})();
