const fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf8');

const regex = /const replyText = response\.text;\s*if \(replyText\) \{\s*finalReply = stripAsterisks\(replyText\);\s*\}/;

const replacement = `const replyText = response.text;

          if (replyText) {
            const trimmed = replyText.trim();
            const lowerTrimmed = trimmed.toLowerCase();
            const unnaturalEndings = [' that', ' or', ' and', ' because', ' would', ' such as', ' including', ' the', ' a', ' an', ' is', ' are', ' for', ' with'];
            
            // In case of max tokens or cut off
            const endsUnnaturally = unnaturalEndings.some(word => lowerTrimmed.endsWith(word));
            
            if (endsUnnaturally && trimmed.length > 0 && !(/[.!?"]$/.test(trimmed))) {
               console.warn("AI response ended unnaturally. Falling back.", { trimmed });
               // Let it fallback
            } else {
               finalReply = stripAsterisks(replyText);
            }
          }`;

code = code.replace(regex, replacement);
fs.writeFileSync('server.ts', code);
