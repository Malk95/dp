const INS=[
{id:'hind',type:'ins',name:'Mrs. Hind Sameh',img:'hind.jpg',rate:4.5,treat:436,fol:2600,bio:'A professional sign language interpreter skilled in bridging communication between deaf and hearing communities.'},
{id:'emily',type:'ins',name:'Emily Carter',img:'emily.jpg',rate:4.8,treat:312,fol:1840,bio:'Software engineer fluent in ASL. I turn code into clear, visual lessons for deaf beginners.'},
{id:'omar',type:'ins',name:'Omar Khaled',img:'omar.jpg',rate:4.3,treat:198,fol:950,bio:'Designer and sign language educator. I teach UI design and visual thinking through hands-on projects.'}];
const STU=[{id:'heba',type:'stu',name:'Heba Salem',img:'heba.jpg',rate:4.5,treat:23,fol:56,done:['c1','c2','c3'],bio:'An intermediate programming student and member of the deaf community, passionate about coding and creating accessible tech solutions.'}];
const ALL=[...INS,...STU];
const C=(id,title,cat,ins,subs,rate,pub,desc,topics)=>({id,title,cat,ins,subs,rate,pub,desc,topics,img:id+'.jpg'});
const COURSES=[
C('c1','Intro to Programming','Programming','emily',1855,4.5,'Every fri, sat','Welcome to itwoc, we aim to provide new learners an easy way to learn the art of code.',['Getting Started with Python','Variables and Data Types','Control Flow','Functions','Lists and Tuples','Dictionaries','Object-Oriented Programming','Final Project']),
C('c2','Web Development Basics','Programming','emily',1320,4.7,'Every sun, tue','Build your first website with HTML, CSS and a little JavaScript, step by step.',['How the web works','HTML structure','Styling with CSS','Layouts with Flexbox']),
C('c3','UI/UX Design Fundamentals','Designing','omar',980,4.4,'Every mon, wed','Learn how to design clear, accessible screens that people love to use.',['What is UX','Users and research','Wireframes','Visual hierarchy']),
C('c4','Graphic Design Essentials','Designing','omar',760,4.2,'Every thu','Colors, type and layout: the building blocks of every strong visual.',['Color theory','Typography','Layout and grids','Composition']),
C('c5','Introduction to Economics','Economy','hind',1105,4.6,'Every sat','Understand how markets, prices and money shape everyday life.',['Supply and demand','Prices and markets','Money and banks','Inflation']),
C('c6','Personal Finance Basics','Economy','hind',890,4.5,'Every tue, thu','Budgeting, saving and smart spending explained in simple, practical steps.',['Making a budget','Saving goals','Debt and credit','Investing basics']),
C('c7','Discrete Mathematics','Math','hind',640,4.3,'Every wed, fri','Logic, sets and graphs, taught visually with plenty of worked examples.',['Logic and proofs','Sets','Relations','Graphs']),
C('c8','Statistics and Data Analysis','Math','emily',1210,4.6,'Every sun','Read data with confidence: averages, charts and simple predictions.',['Averages and spread','Reading charts','Probability','Simple predictions']),
C('c9','Robotics and AI Basics','Programming','emily',1490,4.6,'Every mon, thu','Meet the ideas behind smart machines and write your first programs that learn.',['What is AI','How robots sense','Simple decision rules','Your first AI project']),
C('c10','Photography and Video Basics','Designing','omar',830,4.5,'Every tue, fri','Frame, shoot and edit clear visual stories, from phone clips to aerial shots.',['Framing and light','Shooting video','Editing basics','Telling a story']),
C('c11','Business and Entrepreneurship','Economy','hind',970,4.4,'Every sun, wed','From a first idea to a working plan: learn how small businesses start and grow.',['Finding an idea','Customers and markets','Costs and pricing','Your business plan']),
C('c12','Math for Computer Science','Math','emily',720,4.5,'Every sat, mon','The numbers behind computers: binary, logic and the math that makes code work.',['Binary and number systems','Boolean logic','Counting methods','Algorithms and steps'])];
