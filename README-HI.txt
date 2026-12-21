CHESSVEYROO AI HUB — शुरुआती मोबाइल प्रोटोटाइप

यह एक PWA starter है। इसे अभी असली AI, Canva, vidIQ या YouTube से कनेक्ट नहीं किया गया है।
इसमें workspace navigation, connector selection और demo chat UI काम करते हैं।

Android पर इस्तेमाल:
1. ZIP को extract करें।
2. इस folder को GitHub repository में upload करें (मोबाइल Chrome से github.com खोल सकते हैं)।
3. Repository Settings > Pages में Deploy from a branch चुनें।
4. Branch main और folder /(root) चुनकर Save करें।
5. GitHub Pages का URL Chrome में खोलें।
6. Chrome menu > Add to Home screen / Install app चुनें।

अगला विकास चरण:
- Secure backend बनाना (API keys कभी भी app.js या HTML में न रखें)।
- AI provider API जोड़ना।
- हर connector के लिए official API/OAuth और permissions।
- YouTube OAuth के साथ upload flow; हर publication से पहले user approval अनिवार्य।
- Video processing के लिए server-side FFmpeg या trusted processing service।

सुरक्षा:
किसी भी API secret, Google password या OAuth client secret को सार्वजनिक repository में न डालें।
