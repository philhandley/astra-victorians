// The thirteen homework tasks from the Year 2 Victorians sheet (autumn term 2026), in sheet order.
export const TASKS = [
  { id: 'victorian-school', pts: 5, title: 'Draw and label a Victorian school', brief: 'Draw and label a Victorian school. What is similar and different to our school today?', img: 'classroom.jpg' },
  { id: 'poem', pts: 5, title: 'Copy a Victorian poem', brief: 'Practise your handwriting by copying a short Victorian poem or nursery rhyme as neatly as possible.', img: 'owl-pussycat.jpg' },
  { id: 'wrenbury-walk', pts: 5, title: 'A walk around Wrenbury', brief: 'Go on a walk around Wrenbury and spot three human features and three physical features. Draw or photograph them.', img: 'wrenbury-bridge.jpg' },
  { id: 'queen-victoria-picture', pts: 5, title: 'A picture of Queen Victoria', brief: 'Create a picture of Queen Victoria using any art materials you choose.', img: 'victoria-young.jpg' },
  { id: 'modern-school', pts: 10, title: 'Design a modern school', brief: 'Design and label your own modern school building. Think about what features would make it a great place to learn.', img: 'architect.jpg', app: 'https://philhandley.github.io/astra-architect/v2/' },
  { id: 'map', pts: 10, title: 'A map with a key', brief: 'Create a map of your home, garden or a familiar place using a key and simple symbols.', img: 'os-map.jpg' },
  { id: 'materials', pts: 10, title: 'Materials sorting chart', brief: 'Investigate everyday materials around your home. Create a sorting chart showing materials such as wood, metal, plastic and glass.', img: 'crystal-palace.jpg' },
  { id: 'bathing-machine', pts: 10, title: 'Design a bathing machine', brief: 'Design your own Victorian Bathing Machine.', img: 'bathing-machines.jpg' },
  { id: 'fact-file', pts: 15, title: 'Queen Victoria fact file', brief: 'Create a fact file about Queen Victoria. Include information, pictures and at least five interesting facts.', img: 'victoria-bassano.jpg' },
  { id: 'model-school', pts: 15, title: 'Build a model school', brief: 'Build a model of a school, either Victorian or modern, using recycled materials, construction kits or craft resources.', img: 'board-school.jpg' },
  { id: 'interview', pts: 15, title: 'Interview about school days', brief: 'Interview an older family member about their experiences at school. Compare their school life with your own and present your findings.', img: 'copybook.jpg' },
  { id: 'victorian-day', pts: 15, title: "A Victorian child's day booklet", brief: 'Create a "Victorian Child\'s Day" booklet showing what a typical day might have looked like, including school, home life and chores.', img: 'hoop.jpg' },
  { id: 'landmark', pts: 0, bonus: true, title: 'Visit a Victorian landmark', brief: 'Visit a Victorian landmark or building. Take photographs, create sketches or make notes about what you have discovered.', img: 'anderton.jpg' },
];
export const byId = id => TASKS.find(t => t.id === id);

// The fast one-page versions of seven tasks (sheets/fast-*.html), in a good order to do them: a short sitting each.
// The Victorian school has two: the elevation to draw over and label, and then-and-now to compare.
export const FAST = [
  { task: 'poem', sheet: 'fast-poem.html', pdf: 'fast-poem.pdf', preview: 'fast-poem.jpg', mins: '20 minutes', title: 'Copy four lines of a poem', desc: 'The Owl and the Pussy-Cat, or another short poem: lines to copy it on and a box for a picture.', pages: '1 page, A4' },
  { task: 'queen-victoria-picture', sheet: 'fast-portrait.html', pdf: 'fast-portrait.pdf', preview: 'fast-portrait.jpg', mins: '20 minutes', title: 'Finish her portrait', desc: 'Her head, hair, crown and shoulders are drawn faintly in the frame. Go over them, give her a face, and colour her in.', pages: '1 page, A4' },
  { task: 'model-school', sheet: 'fast-model.html', pdf: 'fast-model.pdf', preview: 'fast-model.jpg', mins: '25 minutes to build', title: 'Build it in LEGO, then a photo page', desc: 'Build your Astra Architect school in LEGO from its plan. Add three photos on the screen, print, and tick what your school has.', pages: '1 page, A4' },
  { task: 'victorian-school', sheet: 'fast-school.html', pdf: 'fast-school.pdf', preview: 'fast-school.jpg', mins: '20 minutes', title: 'Draw over our own school', desc: 'A faint elevation of Wrenbury School, the front drawn square on, to go over and colour. Six parts to name, and four same-or-different ticks.', pages: '1 page, A4 landscape' },
  { task: 'victorian-school', sheet: 'fast-compare.html', pdf: 'fast-compare.pdf', preview: 'fast-compare.jpg', mins: '20 minutes', title: 'Then and now: the same and different', desc: 'A Victorian schoolroom and a classroom today, both with their roofs off and drawn the same size. Name four things in each, then write what is the same and what is different. The two pictures can be cut out.', pages: '1 page, A4' },
  { task: 'fact-file', sheet: 'fast-fact-file.html', pdf: 'fast-fact-file.pdf', preview: 'fast-fact-file.jpg', mins: '20 minutes', title: 'Choose five facts, write five words', desc: 'Tap your five favourite facts and a picture on the screen. The page prints with one word missing from each fact to write in.', pages: '1 page, A4' },
  { task: 'victorian-day', sheet: 'fast-day.html', pdf: 'fast-day.pdf', preview: 'fast-day.jpg', mins: '25 minutes', title: 'A little book to colour and finish', desc: 'One page that folds into a booklet: six pictures to colour, and one missing word to write on each page.', pages: '1 page, A4 landscape' },
  { task: 'wrenbury-walk', sheet: 'fast-walk.html', pdf: 'fast-walk.pdf', preview: 'fast-walk.jpg', mins: 'a short walk, then 10 minutes', title: 'Six photos from a walk', desc: 'Take six photos on a short walk: three things people made, three natural things. Add them on the screen, print, and write what each one is.', pages: '1 page, A4' },
];
