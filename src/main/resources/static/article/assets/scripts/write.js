const $main = document.getElementById('main');
/** @type {HTMLElement[]} */
const $errors = Array.from($main.querySelectorAll(':scope > .error'));
/** @type {HTMLFormElement} */
const $writeForm = document.forms['writeForm'];

$errors.forEach(($error) => {
    /** @type {HTMLButtonElement} */
    const $backButton = $error.querySelector(':scope > [name="back"]');
    $backButton?.addEventListener('click', () => {
        if (history.length > 1) {
            history.back();
        } else {
            window.close();
        }
    });
});

if ($writeForm != null) {
    // region CKEditor 설정
    const {
        ClassicEditor,
        Alignment,
        AutoImage,
        Autoformat,
        Autosave,
        BalloonToolbar,
        ImageBlock,
        BlockQuote,
        BlockToolbar,
        Bold,
        Code,
        CodeBlock,
        Emoji,
        Essentials,
        FontBackgroundColor,
        FontColor,
        FontFamily,
        FontSize,
        GeneralHtmlSupport,
        Heading,
        Highlight,
        ImageCaption,
        ImageInsertViaUrl,
        ImageStyle,
        ImageTextAlternative,
        ImageToolbar,
        ImageUpload,
        ImageInline,
        Indent,
        IndentBlock,
        Italic,
        Link,
        LinkImage,
        List,
        MediaEmbed,
        Mention,
        Paragraph,
        Strikethrough,
        Style,
        Table,
        TableCaption,
        TableToolbar,
        TextTransformation,
        TodoList,
        Underline
    } = window.CKEDITOR;

    const LICENSE_KEY =
        'eyJhbGciOiJFUzI1NiJ9.eyJleHAiOjE3Nzk0MDc5OTksImp0aSI6ImVmZTZhMTUwLWRlNGMtNDNiYy05OGUyLTY1NjQ4MTNmMjlkOCIsImxpY2Vuc2VkSG9zdHMiOlsiMTI3LjAuMC4xIiwibG9jYWxob3N0IiwiMTkyLjE2OC4qLioiLCIxMC4qLiouKiIsIjE3Mi4qLiouKiIsIioudGVzdCIsIioubG9jYWxob3N0IiwiKi5sb2NhbCJdLCJ1c2FnZUVuZHBvaW50IjoiaHR0cHM6Ly9wcm94eS1ldmVudC5ja2VkaXRvci5jb20iLCJkaXN0cmlidXRpb25DaGFubmVsIjpbImNsb3VkIiwiZHJ1cGFsIl0sImxpY2Vuc2VUeXBlIjoiZGV2ZWxvcG1lbnQiLCJmZWF0dXJlcyI6WyJEUlVQIiwiRTJQIiwiRTJXIl0sInZjIjoiNjA1MTUwMzQifQ.f45DUKn-bFpq4Z_8nXYDf_Stjf_jYbc85SfGx7TGJtC8vMcY7biUrvRMQiriIGI_YWpYU96Ccwr1174Yuvbqzg';

    const editorConfig = {
        toolbar: {
            items: [
                'undo',
                'redo',
                '|',
                'heading',
                'style',
                '|',
                'fontSize',
                'fontFamily',
                'fontColor',
                'fontBackgroundColor',
                '|',
                'bold',
                'italic',
                'underline',
                'strikethrough',
                'code',
                '|',
                'emoji',
                'link',
                'mediaEmbed',
                'insertTable',
                'highlight',
                'blockQuote',
                'codeBlock',
                '|',
                'alignment',
                '|',
                'bulletedList',
                'numberedList',
                'todoList',
                'outdent',
                'indent'
            ],
            shouldNotGroupWhenFull: true
        },
        plugins: [
            Alignment,
            Autoformat,
            AutoImage,
            Autosave,
            BalloonToolbar,
            BlockQuote,
            BlockToolbar,
            Bold,
            Code,
            CodeBlock,
            Emoji,
            Essentials,
            FontBackgroundColor,
            FontColor,
            FontFamily,
            FontSize,
            GeneralHtmlSupport,
            Heading,
            Highlight,
            ImageBlock,
            ImageCaption,
            ImageInline,
            ImageInsertViaUrl,
            ImageStyle,
            ImageTextAlternative,
            ImageToolbar,
            ImageUpload,
            Indent,
            IndentBlock,
            Italic,
            Link,
            LinkImage,
            List,
            MediaEmbed,
            Mention,
            Paragraph,
            Strikethrough,
            Style,
            Table,
            TableCaption,
            TableToolbar,
            TextTransformation,
            TodoList,
            Underline
        ],
        balloonToolbar: ['bold', 'italic', '|', 'link', '|', 'bulletedList', 'numberedList'],
        blockToolbar: [
            'fontSize',
            'fontColor',
            'fontBackgroundColor',
            '|',
            'bold',
            'italic',
            '|',
            'link',
            'insertTable',
            '|',
            'bulletedList',
            'numberedList',
            'outdent',
            'indent'
        ],
        fontFamily: {
            supportAllValues: true
        },
        fontSize: {
            options: [10, 12, 14, 'default', 18, 20, 22],
            supportAllValues: true
        },
        heading: {
            options: [
                {
                    model: 'paragraph',
                    title: 'Paragraph',
                    class: 'ck-heading_paragraph'
                },
                {
                    model: 'heading1',
                    view: 'h1',
                    title: 'Heading 1',
                    class: 'ck-heading_heading1'
                },
                {
                    model: 'heading2',
                    view: 'h2',
                    title: 'Heading 2',
                    class: 'ck-heading_heading2'
                },
                {
                    model: 'heading3',
                    view: 'h3',
                    title: 'Heading 3',
                    class: 'ck-heading_heading3'
                },
                {
                    model: 'heading4',
                    view: 'h4',
                    title: 'Heading 4',
                    class: 'ck-heading_heading4'
                },
                {
                    model: 'heading5',
                    view: 'h5',
                    title: 'Heading 5',
                    class: 'ck-heading_heading5'
                },
                {
                    model: 'heading6',
                    view: 'h6',
                    title: 'Heading 6',
                    class: 'ck-heading_heading6'
                }
            ]
        },
        htmlSupport: {
            allow: [
                {
                    name: /^.*$/,
                    styles: true,
                    attributes: true,
                    classes: true
                }
            ]
        },
        image: {
            toolbar: ['toggleImageCaption', 'imageTextAlternative', '|', 'imageStyle:inline', 'imageStyle:wrapText', 'imageStyle:breakText']
        },
        initialData:
            '<h2>Congratulations on setting up CKEditor 5! 🎉</h2>\n<p>\n\tYou\'ve successfully created a CKEditor 5 project. This powerful text editor\n\twill enhance your application, enabling rich text editing capabilities that\n\tare customizable and easy to use.\n</p>\n<h3>What\'s next?</h3>\n<ol>\n\t<li>\n\t\t<strong>Integrate into your app</strong>: time to bring the editing into\n\t\tyour application. Take the code you created and add to your application.\n\t</li>\n\t<li>\n\t\t<strong>Explore features:</strong> Experiment with different plugins and\n\t\ttoolbar options to discover what works best for your needs.\n\t</li>\n\t<li>\n\t\t<strong>Customize your editor:</strong> Tailor the editor\'s\n\t\tconfiguration to match your application\'s style and requirements. Or\n\t\teven write your plugin!\n\t</li>\n</ol>\n<p>\n\tKeep experimenting, and don\'t hesitate to push the boundaries of what you\n\tcan achieve with CKEditor 5. Your feedback is invaluable to us as we strive\n\tto improve and evolve. Happy editing!\n</p>\n<h3>Helpful resources</h3>\n<ul>\n\t<li>📝 <a href="https://portal.ckeditor.com/checkout?plan=free">Trial sign up</a>,</li>\n\t<li>📕 <a href="https://ckeditor.com/docs/ckeditor5/latest/installation/index.html">Documentation</a>,</li>\n\t<li>⭐️ <a href="https://github.com/ckeditor/ckeditor5">GitHub</a> (star us if you can!),</li>\n\t<li>🏠 <a href="https://ckeditor.com">CKEditor Homepage</a>,</li>\n\t<li>🧑‍💻 <a href="https://ckeditor.com/ckeditor-5/demo/">CKEditor 5 Demos</a>,</li>\n</ul>\n<h3>Need help?</h3>\n<p>\n\tSee this text, but the editor is not starting up? Check the browser\'s\n\tconsole for clues and guidance. It may be related to an incorrect license\n\tkey if you use premium features or another feature-related requirement. If\n\tyou cannot make it work, file a GitHub issue, and we will help as soon as\n\tpossible!\n</p>\n',
        language: 'ko',
        licenseKey: LICENSE_KEY,
        link: {
            addTargetToExternalLinks: true,
            defaultProtocol: 'https://',
            decorators: {
                toggleDownloadable: {
                    mode: 'manual',
                    label: 'Downloadable',
                    attributes: {
                        download: 'file'
                    }
                }
            }
        },
        mention: {
            feeds: [
                {
                    marker: '@',
                    feed: [
                        /* See: https://ckeditor.com/docs/ckeditor5/latest/features/mentions.html */
                    ]
                }
            ]
        },
        placeholder: 'Type or paste your content here!',
        style: {
            definitions: [
                {
                    name: 'Article category',
                    element: 'h3',
                    classes: ['category']
                },
                {
                    name: 'Title',
                    element: 'h2',
                    classes: ['document-title']
                },
                {
                    name: 'Subtitle',
                    element: 'h3',
                    classes: ['document-subtitle']
                },
                {
                    name: 'Info box',
                    element: 'p',
                    classes: ['info-box']
                },
                {
                    name: 'CTA Link Primary',
                    element: 'a',
                    classes: ['button', 'button--green']
                },
                {
                    name: 'CTA Link Secondary',
                    element: 'a',
                    classes: ['button', 'button--black']
                },
                {
                    name: 'Marker',
                    element: 'span',
                    classes: ['marker']
                },
                {
                    name: 'Spoiler',
                    element: 'span',
                    classes: ['spoiler']
                }
            ]
        },
        table: {
            contentToolbar: ['tableColumn', 'tableRow', 'mergeTableCells']
        }
    };
    // endregion
    ClassicEditor.create($writeForm['content'], editorConfig).then((editor) => window.editor = editor);
    $writeForm.addEventListener('submit', (e) => {
        e.preventDefault();
        /** @type {CustomLabelObject} */
        const titleLabel = labelObjectMap['writeTitleLabel'];
        titleLabel.hideWarning();
        if ($writeForm['title'].value === '') {
            titleLabel.showWarning('제목을 입력해 주세요.');
            $writeForm['title'].focus();
            return;
        }
        if (!/^.{1,100}$/g.test($writeForm['title'].value)) {
            titleLabel.showWarning('올바른 제목을 입력해 주세요.');
            $writeForm['title'].focus();
            $writeForm['title'].select();
            return;
        }
        /** @type {CustomLabelObject} */
        const contentLabel = labelObjectMap['writeContentLabel'];
        /** @type {string} */
        const content = editor.getData();
        contentLabel.hideWarning();
        // if ($writeForm['content'].value === '') { <<< CKEditor 쓸때는 작동하지 않음
        if (content.length === 0) { // <<< CKEditor 쓸때는 이렇게
            contentLabel.showWarning('내용을 입력해 주세요.');
            editor.focus();
            return;
        }
        if (!/^.{1,50000}$/g.test(content)) {
            contentLabel.showWarning('올바른 내용을 입력해 주세요.');
            editor.focus();
            return;
        }
        const xhr = new XMLHttpRequest();
        const formData = new FormData();
        formData.append('boardId', $writeForm['boardId'].value);
        formData.append('title', $writeForm['title'].value);
        formData.append('content', content);
        xhr.onreadystatechange = () => {
            if (xhr.readyState !== XMLHttpRequest.DONE) {
                return;
            }
            if (xhr.status < 200 || xhr.status >= 400) {
                dialog.showSimpleOk('오류', `요청을 처리하는 도중 오류가 발생하였습니다. 잠시 후 다시 시도해 주세요. (${xhr.status})`);
                return;
            }
            const response = JSON.parse(xhr.responseText);
            switch (response.result) {
                case 'FAILURE':
                    dialog.showSimpleOk('경고', '알 수 없는 이유로 게시글을 작성하지 못하였습니다. 잠시후 다시 시도해 주세요.');
                    break;
                case 'FAILURE_SESSION':
                    dialog.showSimpleYesNo('경고', '세션이 만료되었습니다. 지금 로그인하러 이동할까요?', {
                        yesButtonOnclick: () => window.open('/user/login', '_blank').focus() // JS로 새 탭에서 새 페이지를 열기 위함
                    });
                    break;
                case 'SUCCESS':
                    // 성공시 응답 값은 { result: 'SUCCESS', id: 7 } 과 같다. 여기서 id는 방금 작성한 게시글의 식별자(AUTO_INCREMENT에 의해 자동 생성된).
                    location.href = `/article/?id=${response.id}`;
                    break;
                default:
                    dialog.showSimpleOk('경고', `서버가 알 수 없는 응답을 반환하였습니다. 잠시 후 다시 시도해 주세요. (${response.result})`);
            }
        };
        xhr.open('POST', '/article/');
        xhr.send(formData);
    });
}















