// The long story of each project, shown only on its own page (/projects/:id). The card in the list says what a project is; this
// says why it exists, how it works, what was hard and where it stands. Do not repeat the card's points here (a test checks it).
// Keyed by the project id, so it also applies to a project edited in the admin panel under the same id. A project without an
// entry still gets a page: it shows the card's points instead. Only ProjectDetail imports this, so it is not in the first download.
//
//   lead      one paragraph under the title, different from the card's summary
//   facts     [label, value] pairs for the strip under the header, at most four
//   sections  { title, text: [paragraphs], points: [bullets], figure: { src, alt, caption, width, height } }; all but title optional
export const projectDetails = {
    'planned-lost': {
        lead: 'Planning a day on foot in a new city usually means many open tabs, copied pins and guessing which order makes sense. Planned Lost does that part: you choose the places, it puts them in a sensible walking order and hands the route to Google Maps.',
        facts: [['Role', 'Founder and lead developer'], ['Team', 'Two people'], ['Cities', '13+ in Europe'], ['Stage', 'Live, before the full launch']],
        sections: [
            {
                title: 'How it works',
                points: [
                    'Choose a city and browse its places on a live map, by category. No account is needed for this part.',
                    'Select the stops you like, or take a two-minute quiz that suggests a set for you.',
                    'Choose where the day starts and ends: a stop, your location, an address or any point on the map.',
                    'Get the order of the stops, with minutes and metres for each leg, and open the whole route in Google Maps.',
                ],
            },
            {
                title: 'The route',
                text: [
                    'The planner starts by walking to the nearest stop that is left. Then it adjusts the order, for example so that two food stops do not follow each other or a place is not visited while it is closed. That is not the mathematically shortest route, but it is fast, free to run and makes sense on foot.',
                    'Distances start as straight lines. Streets are not straight, so the walk I report is 30% longer. The number comes from published studies of street networks, rounded to the careful side: a walk shown as 20 minutes should not take 30.',
                ],
            },
            {
                title: 'The places',
                text: ['Candidates come from OpenStreetMap and Wikipedia, and nothing is published before a person has approved it. There is no public transport in the app on purpose: these old towns are small enough to walk.'],
            },
            {
                title: 'Running it like a product',
                points: [
                    'People can export their data or delete their account themselves, at any time.',
                    'Admins must set up a second factor, and it is asked for before a change. Sign-in, sign-up, public forms and the admin area have rate limits.',
                    'There are written steps for restoring a backup and for handling a data breach.',
                    'It runs on free plans, so hosting costs nothing today.',
                ],
            },
            {
                title: 'What comes next',
                points: ['Walking distances that follow real streets.', 'Opening hours for more places, so the plan can use them more often.', 'More cities, and a mobile app that is partly built.'],
            },
        ],
    },
    alloy: {
        lead: 'ALLOY started as a small page for my own half-marathon plan. That page kept its data in one browser. I rebuilt it as an app with one history for runs and gym work, the same on my phone and my PC, that also works with no signal.',
        facts: [['Role', 'Solo project'], ['Built', 'December 2026'], ['Runs on', 'Phone and PC, installable'], ['Licence', 'Source-available, noncommercial']],
        sections: [
            {
                title: 'What you can do with it',
                points: [
                    'Follow a half-marathon program or build a plan week by week, and move a run to another day.',
                    'Log sets, reps and weights with a rest timer, or run intervals with a voice timer.',
                    'Record any other sport, such as swimming or cycling, on the same activity map.',
                    'Set goals for a distance, a monthly total, a lift or a body measure, and follow the progress.',
                ],
                figure: { src: '/projects/alloy-home.webp', alt: 'The ALLOY home screen with a coloured bar for each training day and a list of the latest activities', caption: 'The home screen, with made-up training data.', width: 1280, height: 720 },
            },
            {
                title: 'How offline works',
                text: [
                    'Logging never waits for the server. Every change goes into a database in the browser (IndexedDB) and into an outbox. The outbox is sent about a second after an edit, when the connection comes back, when the app is opened again and every 30 seconds.',
                    'If the same record was changed on two devices, the newer change wins. Sending the same change twice does no harm, and a deleted record leaves a marker behind so the other device deletes it too.',
                ],
            },
            {
                title: 'How it is built',
                text: ['It is one repository with four parts: the rules of training (plain TypeScript, no framework), the exercise library, the API and the web app. The browser and the server both check a record with the same rules, so a record that one accepts is not refused by the other.'],
                figure: { src: '/projects/alloy-charts.webp', alt: 'The ALLOY charts screen with a month of activity and a front and back body figure, the trained muscles in green', caption: 'Charts: the muscles that a month of made-up workouts trained.', width: 1280, height: 720 },
            },
            {
                title: 'Privacy',
                text: ['Heart rate, weight and injuries are health data. The server refuses training data until the person has read the notice and agreed. Everything can be exported as a file, and an account can be deleted from the profile page. Accounts are by invitation.'],
            },
        ],
    },
    'cnn-art-exhibition': {
        lead: 'My deep learning class held an exhibition about what happens inside vision networks. Next to my poster I built a website where visitors can try the method with their own photo.',
        facts: [['Role', 'Student project'], ['Shown', '8 December 2026'], ['Runs on', 'My home server, CPU only'], ['Language', 'English and Polish consent text']],
        sections: [
            {
                title: 'The idea',
                text: [
                    'A network trained to recognise objects reads a picture in layers. Early layers react to edges and colours, deep layers to shapes and whole objects. So the deep layers hold what is in the picture, and the way features appear together holds how it looks.',
                    'The program starts from the photo and changes its pixels a little, 150 times for the poster and up to 300 on the website. Each time it compares the deep features with the photo and the texture with the painting. No part of the painting is pasted in: the brush strokes are new.',
                ],
                figure: { src: '/projects/cnn-steps.webp', alt: 'Three pictures of the same cottage by a lake: the original, an early step with light strokes, and the final result with clear swirling strokes', caption: 'From the original to the result. Most of the change happens in the first 50 steps.', width: 1920, height: 480 },
            },
            {
                title: 'Finding the right balance',
                text: ['One number, the style weight, decides how far the picture moves towards the painting. I ran the same pair with different weights. Too low is only a hint of the style, too high and the house is gone. For the poster I kept the value that left the house clear. On the website, visitors choose between three strengths.'],
                figure: { src: '/projects/cnn-style-weight.webp', alt: 'The same cottage with a low, a middle and a high style weight: light strokes, clear strokes, and a picture where the house has almost disappeared', caption: 'Low, chosen and high style weight. Both source pictures were made with AI.', width: 1920, height: 480 },
            },
            {
                title: 'From the phone to my home',
                text: ['The website runs on Cloudflare and keeps the queue. A small program on my home server asks it for work, makes the picture in a container and keeps it there. The website fetches it through that connection when the visitor opens it.'],
                points: [
                    'At most 60 pictures a day in total, and three for one person in half an hour. A separate limit stops the site at 60% of the free plan.',
                    'At most six pictures wait or run at once, and the page shows an estimate of the wait.',
                    'The browser makes the photo smaller before it is uploaded.',
                ],
            },
            {
                title: 'First version and limits',
                text: ['My first version used DeepDream, which exaggerates the patterns a network sees. I later replaced it with style transfer. That has limits too: pictures are at most 384 pixels on the long side, and one takes about 5 to 30 minutes because there is no graphics card.'],
            },
        ],
    },
    'cw-diploma': {
        lead: 'About two years ago I made a first Morse keyer on an Arduino Uno, and in early 2026 a better one on a Nano. Both could send. Neither could listen to a radio, and the Nano has too little memory for everything I want to add. My diploma project is the version that does the whole job.',
        facts: [['Role', 'Solo diploma project'], ['Started', 'December 2026'], ['Stage', 'Design and simulation'], ['Next', 'Prototype, February 2027']],
        sections: [
            {
                title: 'What the device will do',
                points: [
                    'Send: squeeze keying (iambic A and B) that remembers an early press, or a simple straight key.',
                    'Repeat: five buttons that each send a stored message.',
                    'Listen: decode from a microphone or a cable, and pause while it is sending so it does not hear itself.',
                    'Show: a two-line display always, and a small optional screen for the full menu.',
                    'Teach: exercises in the desktop app, using the same paddle as on the air.',
                ],
            },
            {
                title: 'Choosing the main board',
                text: ['I compared six boards and chose the ESP32-S3. It has 512 kB of memory where the Nano has 2 kB, enough pins for every input and output, and I can test the program in a simulator (Wokwi) before the hardware exists. The Nano stays in the report as the alternative.'],
            },
            {
                title: 'Simulating before soldering',
                text: ['I wrote down one question for each critical part of the circuit and answered it in a circuit simulator (ngspice). Some answers changed the design: a part at the paddle input made the device notice a release too late, so I changed it in the drawing. Others showed me a limit to respect, such as keeping the display close to the board.'],
            },
            {
                title: 'Protecting the radio and the ears',
                text: ['The key lines go through optocouplers, which pass the signal as light, and the radio sound comes in through a small transformer. By design there is no electrical connection between the device and the radio, which should also avoid hum. The circuit itself limits how loud the headphones can get, and two small switch blocks can physically cut the outputs, for example to be sure the buzzer is silent.'],
            },
            {
                title: 'Where it stands',
                text: ['Nothing is soldered yet, and the firmware and the desktop app are not started. The parts are placed on the board by a script I wrote, and a case is started in FreeCAD.'],
                points: ['First a working prototype that sends.', 'Then the decoder, the rest of the firmware and the desktop app.', 'Then the final device, with battery power, by the end of the academic year.'],
            },
        ],
    },
    'wek-practice': {
        lead: 'My university has its own English exam, the WEK. The official practice material I had was four sample papers in PDF. I turned them into an app that asks the questions, adds more and shows what you keep getting wrong.',
        facts: [['Role', 'Solo project'], ['Built', 'December 2026'], ['Pass mark', '25 of 50'], ['Account', 'Not needed']],
        sections: [
            {
                title: 'Two ways to use it',
                points: [
                    'Practice: choose the bachelor or master set, basic or advanced, one section, the number of questions and whether there is a clock.',
                    'Exam: a full paper at your level, against the clock. You see the answers only at the end.',
                ],
            },
            {
                title: 'Learning from mistakes',
                text: ['The app remembers every answer. Questions can come only from the ones you have not tried, got wrong last time, ever got wrong or flagged. The statistics split the score into reading, grammar and vocabulary, and communication, so you see where the points are lost.'],
            },
            {
                title: 'Kept simple on purpose',
                text: ['There is no framework, no server code and no database. The app is a few plain files that a service worker keeps on the device, so it opens at once and works on a train. The other side of that choice: results stay in one browser. To continue on another device you export a file and import it there.'],
            },
            {
                title: 'What to be careful about',
                text: ['It is not an official app. The answers were not checked against an official key, and most of the questions were written with AI. The two kinds are kept apart, so you can practise only with the official ones, and the app says so before you start.'],
            },
        ],
    },
    transcripter: {
        lead: 'Give Transcripter a video and it makes subtitles for it, in the spoken language or translated. Everything happens on the computer: the video is never uploaded, and the internet is used only to install the parts.',
        facts: [['Role', 'Solo project'], ['Built', 'October to November 2026'], ['Output', '.srt subtitle files'], ['Needs', 'No graphics card']],
        sections: [
            {
                title: 'Four ways to find the words',
                text: ['Not every video needs speech recognition, which is the slow way. The app tries these in order and stops at the first that gives text:'],
                points: [
                    'A subtitle track inside the video file.',
                    'A subtitle file next to the video with the same name.',
                    'Text burned into the picture, read with OCR.',
                    'The sound itself, with speech recognition.',
                ],
                figure: { src: '/projects/transcripter-start.webp', alt: 'The Transcripter window: a dark area with a Choose a video button, translation into Polish or English, and two quality levels', caption: 'The app opens in the browser but is served only from the same computer. The yellow numbers belong to its guide.', width: 1280, height: 609 },
            },
            {
                title: 'Keeping the timing right',
                text: ['When a video has a subtitle track or file, its times are copied and not guessed, so the translation matches the picture. When the times come from speech recognition, each line is moved to where speech really starts and ends, so it does not stay on the screen during silence.'],
            },
            {
                title: 'Long jobs on a normal laptop',
                points: [
                    'Several videos can wait in a list. Each runs in a fresh process, and one that fails does not stop the others.',
                    'Finished translations are saved, so a second run does not translate the same lines again. Only the speech recognition starts over.',
                    'A speed check looks at the computer and suggests a model that fits it.',
                ],
            },
            {
                title: 'Limits',
                text: ['Reading text from the picture is the weakest step, and names and technical words should be checked by a person. There is a Windows package, but I have not tested it on a clean Windows computer yet.'],
            },
        ],
    },
    'ticket-manager': {
        lead: 'Ticket Manager is a small board in the style of Jira for a team that writes software: tickets with an ID you can put in a branch name, sprints, reports and a link to GitHub. It runs on a free plan.',
        facts: [['Role', 'Solo project'], ['Size', '80+ merged pull requests'], ['Tests', '200+ automated'], ['Accounts', 'By invitation']],
        sections: [
            {
                title: 'A ticket from start to end',
                text: ['Every ticket gets an ID such as TM-12. In a linked repository, the commits and pull requests that mention the ID appear on the ticket, and the ticket moves by itself when the pull request is opened or merged. An open board can update without reloading.'],
                figure: { src: '/projects/ticket-manager-board.webp', alt: 'A Ticket Manager board with a sprint and columns for to do, in progress, under review and merged', caption: 'The board of a made-up project.', width: 1280, height: 720 },
            },
            {
                title: 'When will it be done?',
                text: ['The reports page looks at how many tickets were finished per week and turns that into three dates. If the slowest pace would never finish the work, it says so and does not invent a date.'],
                figure: { src: '/projects/ticket-manager-reports.webp', alt: 'The reports page with counts of tickets and an optimistic, a realistic and a pessimistic finish date above a chart', caption: 'The forecast, with made-up tickets.', width: 1280, height: 720 },
            },
            {
                title: 'Cleaning up a file of 3,300 lines',
                text: [
                    'The server had grown into one file with about 70 routes, and a change in one feature could break another. I split it into domains (tickets, projects, sprints, access, reports and others), in small pull requests, usually one domain at a time.',
                    'A domain may use another only through its public file, and a test fails if someone breaks that rule.',
                ],
            },
            {
                title: 'From a server to Cloudflare',
                text: ['The first version was made for a Linux server, with its own backup and certificate setup. On Cloudflare there is no machine to look after, and the database can be restored to any moment of the last seven days.'],
            },
        ],
    },
    'voucher-tool': {
        lead: 'A cooperative receives loan payments and fees from its members through the bank. In the accounts, each payment becomes two matching lines, a debit and a credit. This program makes those vouchers from the bank files and replaces an old Excel file with macros.',
        facts: [['Role', 'Solo project'], ['Used by', 'A cooperative'], ['Data', 'Stays on their computer'], ['Runs on', 'Windows, Linux, macOS']],
        sections: [
            {
                title: 'From bank file to voucher',
                points: [
                    'Choose the Excel file downloaded from the bank.',
                    'For fees, the program finds the member number and name in the payment text. A wrong match can be corrected and is remembered. Loan payments come from the columns of the file.',
                    'It writes a debit and a credit line for each member and checks that both sides are equal.',
                    'The result is an Excel file with the same layout as before, plus a sheet with the original bank rows to compare.',
                ],
            },
            {
                title: 'Careful with real accounts',
                text: ['The program can also type the vouchers into the accounting website. A mistake there is hard to undo, so this part is strict:'],
                points: [
                    'It is switched off until someone turns it on in the settings.',
                    'The person signs in themselves, in a normal browser window. The program never stores the password.',
                    'One mode fills the form and leaves saving to the person. The other also saves, after one clear confirmation.',
                    'If a voucher cannot be filled in or its save cannot be confirmed, it stops and leaves the remaining ones untouched.',
                    'A simulation shows every step first, with no connection at all.',
                ],
            },
            {
                title: 'Made for people who do not install software',
                text: ['The Windows version is one zip file with Python inside. It needs no installation and no administrator rights: unzip it, double-click, and enter a licence code once. The data stays on that computer, and the program can make a backup file.'],
            },
        ],
    },
    'cw-keyer': {
        lead: 'Morse code depends on timing: a dash is three dots long, and the gaps matter as much as the tones. A keyer does the timing for you. You only decide which side of the paddle to press. This is the hobby version that my diploma project now continues.',
        facts: [['Role', 'Solo project'], ['Boards', 'Arduino Uno, then Nano'], ['Published', 'February 2026'], ['Speed', '5 to 45 words per minute']],
        sections: [
            {
                title: 'What it does',
                points: [
                    'Press one side for dots, the other for dashes, or both to alternate.',
                    'The display shows the letters, the dots and dashes, or both, so you see at once if you sent what you meant.',
                    'Two knobs set speed and tone. A volume knob is in the circuit, but the program does not use it yet.',
                    'Connected to a computer, it plays the letters and numbers you type and accepts commands such as mode and status.',
                ],
                figure: { src: '/projects/cw-keyer-schematic.webp', alt: 'The circuit drawing of the keyer: an Arduino Nano in the middle with paddle input, knobs, buttons, buzzer, headphone amplifier and a display', caption: 'The circuit, drawn in KiCad.', width: 1600, height: 1097 },
            },
            {
                title: 'Timing without waiting',
                text: ['One dot lasts 1200 divided by the speed, in milliseconds: 60 ms at 20 words per minute. The program does not stop to wait for a dot to end. It checks the clock on every pass, so it can read the knobs while a tone is playing.', 'The same clock separates letters and words. It counts from the start of the last dot or dash, which can split a letter. The next version should fix that.'],
            },
            {
                title: 'Why there is a next version',
                text: ['It decodes what I send, but it cannot listen to a radio, and its radio and headphone outputs were only drawn, never built. The Nano also has only 2 kB of memory. Those are the points the diploma version is designed around.'],
            },
        ],
    },
    'cw-trainer': {
        lead: 'The training software I started with was closed source and did not run on Linux. This is my own: a desktop program that plays Morse for you to write down, or checks what you send with a real paddle.',
        facts: [['Role', 'Solo project'], ['Published', 'February 2026'], ['Runs on', 'Windows and Linux'], ['Keyer', 'Optional, over USB']],
        sections: [
            {
                title: 'Two kinds of drills',
                points: [
                    'Receiving: listen and type what you heard.',
                    'Sending: the program shows a text, you send it with the paddle and it compares the two.',
                    'Both work with real words or random characters. For random ones you choose which characters may appear and how long the groups are.',
                ],
            },
            {
                title: 'Hearing letters at full speed',
                text: ['Slow Morse can make you count dots and not hear the rhythm. So the program can add a pause between characters and keep each character fast. You hear the real rhythm and still have time to think.'],
            },
            {
                title: 'With or without the keyer',
                text: ['With the keyer connected, the window shows the speed, tone and mode when you change them on the device. Without it, you can switch to computer sound, at 5 to 60 words per minute, and practise receiving.'],
            },
            {
                title: 'Seeing the progress',
                text: ['When you close the program, the session is saved in a simple table file on the computer. One chart shows the accuracy over time and another the five characters with the highest error rate, which is a good place to start the next session.'],
            },
        ],
    },
    'home-lab': {
        lead: 'My home lab is an old laptop that works as a server. I set it up to have my own Git server and to run the automated tests of my projects without the limits of a hosted service. It now does heavier work for them too.',
        facts: [['Role', 'I set it up and run it'], ['Hardware', 'ThinkPad E540'], ['Since', 'October 2026'], ['SSH access', 'Private network only']],
        sections: [
            {
                title: 'What runs on it',
                points: [
                    'My own Git server, with a runner for automated tests.',
                    'The program that paints the pictures for the CNN Art Exhibition.',
                    'A monitor that notices when a service or a regular job stops.',
                ],
            },
            {
                title: 'Two Git servers, one history',
                text: ['Planned Lost lives on GitHub and on my server at the same time, and a job copies new commits between them. The main branch moves only from GitHub to my server, other branches in both directions. If a branch has gone different ways on the two sides, the job leaves it alone and I decide, because an automatic fix could lose work.'],
            },
            {
                title: 'Updates that wait for a good moment',
                text: ['Some updates need a restart, and a restart in the middle of a backup is a bad idea. A script checks every five minutes and restarts only when all of these are true:'],
                points: [
                    'An update is really waiting for a restart, and it is night.',
                    'No tests, backup or update is running, and nobody is signed in.',
                    'Every running container is set to come back by itself, and the server has been up for at least 20 hours.',
                    'All of this has stayed true for ten minutes.',
                ],
            },
            {
                title: 'Backups and notes',
                text: ['The server makes a backup of the Planned Lost database every night, and I restored one to be sure that it works. The setup steps are in a guide that I keep, with what each command does and why.'],
            },
        ],
    },
    'application-tracker': {
        lead: 'Looking for a job creates a lot of small facts: where I applied, which CV I sent, who answered, when to write again. I kept them in a spreadsheet first, and this program took over its data. It runs only on my own computer and does not accept connections from outside.',
        facts: [['Role', 'Solo project'], ['Built', 'October to November 2026'], ['Data', 'Local SQLite and files'], ['AI', 'Optional, local models']],
        sections: [
            {
                title: 'Around one offer',
                points: [
                    'The offer keeps its deadline, status, scores, notes and the CV I sent.',
                    'Follow-ups show up in a calendar, so a silent company is not forgotten.',
                    'People to contact, a salary calculator and a planner for LinkedIn posts have their own pages.',
                    'Everything can be exported to one file, with the PDFs if I want, and imported again.',
                ],
            },
            {
                title: 'Practising English in the same place',
                text: ['The English part follows the Cambridge B2 First exam. The app finds the skill behind my mistakes, gives a short lesson and a drill, and tests it again after 2 and 7 days. A last check comes after 21 days. Speaking answers are turned into text on the computer.'],
            },
            {
                title: 'What the AI may and may not do',
                text: ['The language model runs locally and is slow without a graphics card: feedback on a text takes two to three minutes. So it has a small, checked role:'],
                points: [
                    'Answer keys and exam marks come from checked data and normal code. For writing and speaking, the model gives only a first opinion from 0 to 5.',
                    'A correction counts only if the words it quotes are really in my text.',
                    'If the model is off, everything else keeps working.',
                ],
            },
            {
                title: 'Rules that check themselves',
                text: ['The code has four layers, and each may only use the ones below it. The parts, such as jobs, English and people, may use each other only if a short list allows it. Both rules are tests, so breaking one fails right away and not months later.'],
            },
        ],
    },
    platform: {
        lead: 'I wanted a site I can explain: no page builder, and a written reason for each larger decision. It is also where I try things out, such as the ASCII donut on the home page.',
        facts: [['Role', 'Solo project'], ['Hosting', 'One Cloudflare Worker'], ['Tests', '590+ automated'], ['Tracking', 'No cookies for visitors']],
        sections: [
            {
                title: 'It used to be bigger',
                text: ['The first plan was a platform with accounts, roles and several tools. Then I decided that visitors do not need accounts on a portfolio. I took the tools out, so that each can be its own project, and kept the portfolio.'],
            },
            {
                title: 'Rules I hold it to',
                points: [
                    'A size limit for the first download. The automatic check on each pull request fails above it.',
                    'Every animation can be switched off, by the system setting or the switch in the footer.',
                    'Page views are only counted per page and day, without an address or a cookie.',
                    'Each larger decision is one short file: what the question was, what I chose and what it costs.',
                ],
            },
            {
                title: 'Behind the page',
                text: ['One Worker serves the pages and a small API. A private admin area lets me edit the projects and read messages. If the database does not answer, the projects come from a built-in list, so the page is never empty.'],
            },
        ],
    },
    easyadmin: {
        lead: 'In 2024 I set up an Ubuntu server on an old laptop for a small office, to share files and keep backups. I wrote EasyAdmin so that a person without technical knowledge could do the common admin tasks without typing commands.',
        facts: [['Role', 'Solo project'], ['Built', 'September 2024'], ['Languages', 'Turkish, English, Polish'], ['Install', 'One script file']],
        sections: [
            {
                title: 'A menu in place of commands',
                text: ['EasyAdmin is a single Bash file. It shows a menu in the chosen language, and the script runs the right command for the task. Nobody has to remember the commands or their options.'],
            },
            {
                title: 'What the menu covers',
                points: ['Adding and managing user accounts.', 'Managing permissions.', 'Packing old log files into an archive.'],
            },
            {
                title: 'One file',
                text: ['The whole tool is one script, so putting it on another server means copying one file. It is made for Ubuntu and other systems based on Debian.'],
            },
        ],
    },
};
