const { Transform } = require('stream');

class StatsStream extends Transform {
    _transform(chunk, encoding, callback) {
        const text = chunk.toString();
        const cleanText = text.trim();
        const charCount = cleanText.length;
        const wordCount = cleanText === '' ? 0 : cleanText.split(/\s+/).length;

        const stats = `\n[Статистика: символів - ${charCount}, слів - ${wordCount}]\n`;

        this.push(text + stats);
        callback();
    }
}

process.stdin.pipe(new StatsStream()).pipe(process.stdout);