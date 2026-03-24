const { Transform } = require('stream');

class UpperCaseStream extends Transform {
    _transform(chunk, encoding, callback) {
        this.push(chunk.toString().toUpperCase());
        callback();
    }
}

process.stdin.pipe(new UpperCaseStream()).pipe(process.stdout);