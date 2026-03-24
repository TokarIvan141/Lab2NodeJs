const { Transform } = require('stream');

class HighlightStream extends Transform {
    constructor(keywords, numberColor) {
        super();
        this.keywords = keywords;
        this.numberColor = numberColor;
        this.reset = '\x1b[0m';
    }

    _transform(chunk, encoding, callback) {
        let text = chunk.toString();

        for (const [word, color] of Object.entries(this.keywords)) {
            const regex = new RegExp(`\\b(${word})\\b`, 'gi');
            text = text.replace(regex, `${color}$1${this.reset}`);
        }

        text = text.replace(/\b(\d+)\b/g, `${this.numberColor}$1${this.reset}`);

        this.push(text);
        callback();
    }
}

const keywords = {
    'error': '\x1b[31m',
    'success': '\x1b[32m',
    'node': '\x1b[35m'
};
const numberColor = '\x1b[36m';

process.stdin.pipe(new HighlightStream(keywords, numberColor)).pipe(process.stdout);