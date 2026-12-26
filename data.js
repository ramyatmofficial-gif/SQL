// All lesson content. Change questions, tables and answers here.
const DB_MAIN = `
CREATE TABLE HOUSE (HouseID INT PRIMARY KEY, HouseName VARCHAR(15), Colour VARCHAR(10), Points INT);
INSERT INTO HOUSE VALUES (1,'Falcon','Blue',320),(2,'Oryx','Red',295),(3,'Gazelle','Green',340),(4,'Dolphin','Yellow',280);
CREATE TABLE STUDENT (AdmNo INT PRIMARY KEY, Name VARCHAR(20) NOT NULL, City VARCHAR(15), DOB DATE, Marks INT, HouseID INT, FOREIGN KEY (HouseID) REFERENCES HOUSE(HouseID));
INSERT INTO STUDENT VALUES (1201,'Arjun','Sharjah','2009-03-14',88,1),(1202,'Faizan','Dubai','2009-07-02',74,2),(1203,'Kiran','Ajman','2008-11-25',NULL,1),(1204,'Rohan','Sharjah','2009-01-09',91,3),(1205,'Zayan','Dubai','2009-05-30',65,2),(1206,'Nikhil','Sharjah','2008-12-18',79,3);`;
const DB_EMP = `
CREATE TABLE EMP (EmpNo INT PRIMARY KEY, EName VARCHAR(20), Dept VARCHAR(10), City VARCHAR(15), Salary INT, Bonus INT, DOJ DATE);
INSERT INTO EMP VALUES (101,'Anil Kumar','Sales','Sharjah',8200,500,'2019-04-15'),(102,'Bilal Khan','IT','Dubai',12500,NULL,'2020-01-10'),(103,'Charu Nair','HR','Ajman',7600,300,'2021-11-03'),(104,'Deepa Menon','IT','Sharjah',14200,900,'2018-06-21'),(105,'Esa Rahman','Sales','Dubai',9100,NULL,'2022-11-17'),(106,'Farah Ali','HR','Sharjah',8800,450,'2020-08-05'),(107,'Gautam Rao','IT','Dubai',11000,600,'2023-02-14'),(108,'Hari Das','Sales','Sharjah',6900,NULL,'2021-06-30');
CREATE TABLE DEPT (Dept VARCHAR(10) PRIMARY KEY, Manager VARCHAR(20), Floor INT);
INSERT INTO DEPT VALUES ('Sales','Sana Iqbal',1),('IT','Omar Zaid',2),('HR','Leena Paul',2),('Admin','Vivek Shah',3);`;
const EMP_NEW = `INSERT INTO EMP VALUES (109,'Imran Sait','Admin','Sharjah',9900,200,'2024-12-01'),(110,'Jaya Pillai','IT','Dubai',10000,NULL,'2015-05-09'),(111,'Kabir Anand','HR','Sharjah',15000,100,'2024-03-11');`;
const DB_LIB = `
CREATE TABLE BOOK (BookID CHAR(4) PRIMARY KEY, Title VARCHAR(30), Subject VARCHAR(15), Price INT, Qty INT);
INSERT INTO BOOK VALUES ('B101','Python Made Easy','Computer',120,6),('B102','SQL by Example','Computer',95,4),('B103','World Atlas','Geography',150,3),('B104','Desert Life','Science',80,5),('B105','Stars and Planets','Science',110,7),('B106','Short Stories','English',60,9);
CREATE TABLE ISSUE (IssueNo INT PRIMARY KEY, BookID CHAR(4), Member VARCHAR(20), IssueDate DATE, FOREIGN KEY (BookID) REFERENCES BOOK(BookID));
INSERT INTO ISSUE VALUES (1,'B102','Adil','2026-11-03'),(2,'B105','Varun','2026-11-09'),(3,'B102','Samuel','2026-11-24'),(4,'B101','Adil','2026-12-02');`;
const DB_SPORT = `
CREATE TABLE ATHLETE (ID INT PRIMARY KEY, Name VARCHAR(20), Team VARCHAR(10), Sport VARCHAR(12), Points INT, JoinDate DATE);
INSERT INTO ATHLETE VALUES (1,'Aryan Shah','Red','Football',45,'2024-09-12'),(2,'Basil Omar','Blue','Cricket',62,'2025-01-20'),(3,'Chirag Jain','Red','Cricket',NULL,'2025-09-08'),(4,'Danish Ali','Green','Football',38,'2024-04-03'),(5,'Ehsan Malik','Blue','Football',57,'2025-09-25'),(6,'Farhan Noor','Green','Cricket',71,'2024-01-15');`;
const DB_FLY = `
CREATE TABLE FLIGHT (FNo CHAR(4) PRIMARY KEY, Origin VARCHAR(15), Dest VARCHAR(15), Fare INT);
INSERT INTO FLIGHT VALUES ('AE11','Sharjah','Kochi',620),('AE22','Sharjah','Mumbai',540),('AE33','Dubai','Delhi',700),('AE44','Sharjah','Cairo',980);
CREATE TABLE BOOKING (BNo INT PRIMARY KEY, FNo CHAR(4), Passenger VARCHAR(20), Seats INT, FOREIGN KEY (FNo) REFERENCES FLIGHT(FNo));
INSERT INTO BOOKING VALUES (501,'AE11','Joel',2),(502,'AE22','Imran',1),(503,'AE11','Dev',4),(504,'AE33','Yusuf',3),(505,'AE22','Neil',5),(506,'AE11','Sahil',1);`;
const DBS = { main: DB_MAIN, emp: DB_EMP, lib: DB_LIB, sport: DB_SPORT, fly: DB_FLY };

const TOPICS = {
  dbms: ['Database concepts and keys', 'keys'], basics: ['SQL basics and data types', 'classify'], cmds: ['DDL and DML commands', 'commands'],
  select: ['SELECT and operators', 'select'], func: ['Single row functions', 'math'], group: ['Aggregates, sorting and grouping', 'groupby'], join: ['SQL joins', 'joins']
};
const LV = { E: 'Easy', A: 'Average', D: 'Difficult' };

// Starter
const SORT = [['CREATE','DDL'],['INSERT','DML'],['SELECT','DQL'],['ALTER','DDL'],['UPDATE','DML'],['DROP','DDL'],['DELETE','DML'],['DESCRIBE a table is about its …','DDL']].slice(0, 7);
const PICK = [
  ["SELECT * FROM STUDENT WHERE City = 'Dubai';", 'Only the two rows whose City is Dubai pass the test.'],
  ['SELECT * FROM STUDENT WHERE Marks > 75;', 'Kiran is left out: NULL > 75 is not true, it is unknown.'],
  ["SELECT * FROM STUDENT WHERE Name LIKE '%an';", 'Names that end in “an”: % stands for any number of characters.'],
  ['SELECT * FROM STUDENT WHERE Marks IS NULL;', 'IS NULL finds the missing value. Marks = NULL would find nothing.'],
  ["SELECT * FROM STUDENT WHERE City = 'Sharjah' AND Marks BETWEEN 79 AND 90;", 'BETWEEN includes both ends, so 79 counts. Rohan’s 91 is too high.']
];

// Concept revision. fig = drawing function name in the page
const CARDS = [
  { id: 'dbms', no: '3.1 – 3.3', t: 'Database and DBMS', fig: 'dbms',
    p: ['A <b>database</b> is an organised collection of related data. A <b>DBMS</b> (MySQL, Oracle, SQLite) is the software that creates, stores, secures and searches it.'],
    pts: ['Less redundancy: each fact is stored once', 'No inconsistency: one update reaches everyone', 'Data sharing by many users at a time', 'Security through logins and access rights', 'Integrity rules, backup and recovery'],
    q: ['The same student’s phone number is different in the library file and the bus file. What is this called?', ['Data inconsistency','Data security','Data sharing'], 0, 'Copies that disagree are inconsistent. Redundancy (repeated copies) is what causes it.'] },
  { id: 'keys', no: '3.4 – 3.5', t: 'Relational database and keys', fig: 'keys',
    p: ['A relation is a table. A row is a <b>tuple</b>, a column is an <b>attribute</b>. <b>Degree</b> counts columns, <b>cardinality</b> counts rows, and a <b>domain</b> is the set of values allowed in a column.'],
    pts: ['Candidate key: any attribute that could identify each row', 'Primary key: the candidate key chosen; unique and never NULL', 'Alternate key: a candidate key that was not chosen', 'Foreign key: refers to the primary key of another table'],
    q: ['Three rows are deleted from a table and one column is added. What happens?', ['Cardinality falls by 3, degree rises by 1','Degree falls by 3, cardinality rises by 1','Both stay the same'], 0, 'Rows are cardinality. Columns are degree.'] },
  { id: 'classify', no: '3.6 – 3.10', t: 'SQL and its command families', fig: 'classify',
    p: ['<b>SQL</b> is the standard language for relational databases. It is non-procedural: you say <i>what</i> you want, not how to find it. Commands are not case-sensitive and end with a semicolon.'],
    pts: ['DDL changes the structure of a table', 'DML changes the rows inside it', 'DQL only reads, so nothing changes', 'MySQL is a free, open-source RDBMS that uses SQL'],
    q: ['DROP and DELETE both remove things. Which is DDL?', ['DROP','DELETE','Both'], 0, 'DROP removes the table itself, structure included. DELETE removes rows and the table stays.'] },
  { id: 'types', no: '3.11', t: 'SQL data types', fig: 'types',
    p: ['Choose the smallest type that fits. Text and dates go inside quotes; numbers do not. A date is written <code>\'YYYY-MM-DD\'</code>.'],
    pts: ['CHAR(n): fixed length, padded with spaces', 'VARCHAR(n): variable length, uses only what it needs', 'INT for whole numbers; DECIMAL(7,2) has 7 digits in all, 2 after the point', 'DATE for dates; NULL means unknown, not zero'],
    q: ['What is the largest value DECIMAL(5,2) can hold?', ['999.99','99999.99','99.999'], 0, 'Five digits in total with two after the point leaves three before it.'] },
  { id: 'commands', no: '3.12', t: 'DDL and DML commands', sql: "CREATE TABLE CLUB (ClubID INT PRIMARY KEY, ClubName VARCHAR(20) NOT NULL);\nINSERT INTO CLUB VALUES (1,'Robotics'),(2,'Chess');\nALTER TABLE CLUB ADD Fee INT;\nUPDATE CLUB SET Fee = 50 WHERE ClubID = 1;\nDELETE FROM CLUB WHERE ClubID = 2;\nSELECT * FROM CLUB;",
    p: ['Run the block, then add a line of your own. This editor is a real database, and Reset tables brings the original back.'],
    pts: ['CREATE TABLE, ALTER TABLE and DROP TABLE work on structure', 'INSERT INTO … VALUES adds rows', 'UPDATE … SET … WHERE changes rows', 'Leave out WHERE and every row is changed or deleted'],
    q: ['UPDATE STUDENT SET Marks = 50; changes how many of the six rows?', ['All six','Only the first','None, it is an error'], 0, 'With no WHERE, the change applies to every row.'] },
  { id: 'select', no: '3.13', t: 'SELECT and operators', sql: "SELECT Name, Marks + 5 AS Bonus_Marks\nFROM STUDENT\nWHERE City IN ('Sharjah','Ajman') AND Marks IS NOT NULL;",
    p: ['SELECT chooses <b>columns</b>, WHERE chooses <b>rows</b>. DISTINCT removes repeated values and AS gives a column a new heading.'],
    pts: ['Relational: =  >  <  >=  <=  <> (or !=)', 'Logical: AND, OR, NOT', 'BETWEEN a AND b includes both ends', 'IN (list) matches any value in the list', "LIKE: % is any number of characters, _ is exactly one", 'IS NULL and IS NOT NULL for missing values'],
    q: ["Which names match LIKE '_a%'?", ['Those with a as the second letter','Those that start with a','Those that contain a anywhere'], 0, 'One underscore holds the first place, then a, then anything.'] },
  { id: 'math', no: '4.2 – 4.3.1', t: 'Numeric functions', sql: "SELECT POWER(2,5), MOD(17,5), ROUND(1456.789,1), ROUND(1456.789,-2);",
    p: ['A <b>single row function</b> gives one answer for every row it reads. You can test one without a table.'],
    pts: ['POWER(x,y) or POW(x,y): x raised to y', 'MOD(x,y): remainder of x ÷ y', 'ROUND(x): nearest whole number', 'ROUND(x,2): two decimals; ROUND(x,-2): nearest hundred'],
    q: ['ROUND(2748.5, -3) gives', ['3000','2750','2700'], 0, 'Minus three rounds to the nearest thousand.'] },
  { id: 'text', no: '4.3.2', t: 'String functions', fig: 'text', sql: "SELECT Name, UCASE(Name), LENGTH(Name), LEFT(Name,3), MID(Name,2,3), INSTR(Name,'a')\nFROM STUDENT;",
    p: ['Positions in SQL start at <b>1</b>, not 0 as in Python.'],
    pts: ['UCASE/UPPER and LCASE/LOWER change case', 'MID/SUBSTR/SUBSTRING(s, start, count)', 'LEFT(s,n) and RIGHT(s,n) cut from an end', 'LENGTH(s) counts spaces too', 'INSTR(s, t): where t begins, 0 if absent', 'LTRIM, RTRIM, TRIM remove outer spaces only'],
    q: ["MID('SHARJAH', 4, 3) gives", ['RJA','ARJ','JAH'], 0, 'Position 4 is R; take three letters: R, J, A.'] },
  { id: 'date', no: '4.3.3', t: 'Date and time functions', sql: "SELECT Name, DOB, DAY(DOB), MONTHNAME(DOB), YEAR(DOB), DAYNAME(DOB)\nFROM STUDENT;\nSELECT NOW(), DATE(NOW());",
    p: ['Use these in WHERE as well, for example <code>WHERE MONTH(DOB) = 12</code>.'],
    pts: ['NOW(): current date and time', 'DATE(x): only the date part', 'DAY, MONTH, YEAR: numbers', 'MONTHNAME and DAYNAME: words, such as December and Friday'],
    q: ["MONTH('2026-12-26') and MONTHNAME('2026-12-26') give", ['12 and December','December and 12','26 and December'], 0, 'MONTH returns the number, MONTHNAME the word.'] },
  { id: 'aggregate', no: '4.4 – 4.5', t: 'Aggregates and ORDER BY', sql: "SELECT COUNT(*), COUNT(Marks), SUM(Marks), AVG(Marks), MAX(Marks), MIN(Marks)\nFROM STUDENT;\nSELECT Name, Marks FROM STUDENT ORDER BY Marks DESC;",
    p: ['A <b>multiple row</b> (aggregate) function reads many rows and returns one value. Kiran’s Marks is NULL, so watch the two counts.'],
    pts: ['SUM, AVG, MAX, MIN and COUNT(column) ignore NULL', 'COUNT(*) counts every row', 'ORDER BY sorts ascending unless you add DESC', 'ORDER BY City, Marks DESC sorts within each city'],
    q: ['Marks are 80, NULL and 60. AVG(Marks) is', ['70','46.67','NULL'], 0, 'The NULL is skipped, so it is 140 ÷ 2.'] },
  { id: 'groupby', no: '4.6 – 4.7', t: 'GROUP BY and HAVING', fig: 'group', sql: "SELECT City, COUNT(*) AS Students, AVG(Marks) AS Average\nFROM STUDENT\nGROUP BY City\nHAVING COUNT(*) >= 2\nORDER BY Average DESC;",
    p: ['GROUP BY gathers rows with the same value and gives <b>one result row for each group</b>.'],
    pts: ['WHERE filters rows before grouping', 'HAVING filters groups after grouping', 'Aggregates are allowed in HAVING, never in WHERE', 'Write in order: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY'],
    q: ['To show only cities with more than 2 students, the condition goes in', ['HAVING','WHERE','ORDER BY'], 0, 'The count exists only once the groups are made.'] },
  { id: 'joins', no: '4.8', t: 'SQL joins', fig: 'join', sql: "SELECT Name, S.HouseID, HouseName\nFROM STUDENT S, HOUSE H\nWHERE S.HouseID = H.HouseID;",
    p: ['A join combines rows of two tables. With no condition you get the <b>Cartesian product</b>: every row paired with every row.'],
    pts: ['Cartesian product: degrees add, cardinalities multiply', 'Equi join: keep pairs where the common column is equal', 'NATURAL JOIN: same match, common column shown once', 'Write table.column when both tables have that column'],
    q: ['STUDENT has 6 rows and HOUSE has 4. SELECT * FROM STUDENT, HOUSE; gives', ['24 rows','10 rows','6 rows'], 0, '6 × 4 = 24 pairs.'] }
];

// Revision test: 70 marks. For options, the first one is the answer; the page shuffles them.
const AR = ['Both A and R are true, and R is the correct explanation of A', 'Both A and R are true, but R is not the correct explanation of A', 'A is true, but R is false', 'A is false, but R is true'];
const SECTIONS = [
  { id: 'mcq', t: 'Multiple choice', n: 'Choose one answer.', q: [
    { id:'m1', l:'E', tp:'dbms', q:'The candidate key chosen to identify every tuple of a relation uniquely is the', o:['primary key','foreign key','alternate key','domain'], x:'The candidate key that is selected becomes the primary key. The others are alternate keys.' },
    { id:'m2', l:'E', tp:'dbms', q:'A relation has 45 rows and 6 columns. Its degree and cardinality are', o:['6 and 45','45 and 6','51 and 6','6 and 270'], x:'Degree is the number of attributes (6). Cardinality is the number of tuples (45).' },
    { id:'m3', l:'E', tp:'basics', q:'Which of these is a DDL command?', o:['ALTER','UPDATE','INSERT','SELECT'], x:'ALTER changes the structure. UPDATE and INSERT are DML; SELECT is DQL.' },
    { id:'m4', l:'E', tp:'basics', q:'Every bus code has exactly six characters, such as AE1024. The most suitable data type is', o:['CHAR(6)','INT(6)','DATE','DECIMAL(6,0)'], x:'The length is always the same and there are letters, so CHAR(6) fits.' },
    { id:'m5', l:'E', tp:'func', q:'Which function returns the weekday, such as Saturday, for a date?', o:['DAYNAME()','DAY()','MONTHNAME()','DATE()'], x:'DAY() gives the day number of the month; DAYNAME() gives the weekday.' },
    { id:'m6', l:'E', tp:'group', q:'If neither ASC nor DESC is written after ORDER BY Marks, the rows appear', o:['in ascending order of Marks','in descending order of Marks','in the order they were inserted','as an error'], x:'Ascending is the default.' },
    { id:'m7', l:'A', tp:'group', q:'A table has 5 rows. In two of them Bonus is NULL. What do COUNT(*) and COUNT(Bonus) return?', o:['5 and 3','5 and 5','3 and 3','3 and 5'], x:'COUNT(*) counts rows. COUNT(Bonus) skips the two NULLs.' },
    { id:'m8', l:'A', tp:'func', q:'What is the output?', s:'SELECT ROUND(1456.789, -2);', o:['1500','1456.79','1400','1460'], x:'-2 rounds to the nearest hundred.' },
    { id:'m9', l:'A', tp:'func', q:'What is the output?', s:"SELECT MID('INFORMATICS', 3, 4);", o:['FORM','NFOR','ORMA','FOR'], x:'Start at the 3rd letter, F, and take 4 letters.' },
    { id:'m10', l:'A', tp:'select', q:'Which condition finds names whose second letter is a?', o:["Name LIKE '_a%'","Name LIKE '%a%'","Name LIKE 'a_%'","Name = '_a%'"], x:'One underscore stands for exactly one character, then a, then anything.' },
    { id:'m11', l:'A', tp:'cmds', q:'Which command removes all the rows of STOCK but keeps the empty table?', o:['DELETE FROM STOCK;','DROP TABLE STOCK;','ALTER TABLE STOCK DROP;','UPDATE STOCK SET NULL;'], x:'DELETE removes rows. DROP TABLE would remove the structure as well.' },
    { id:'m12', l:'A', tp:'select', q:'Marks BETWEEN 50 AND 80 means the same as', o:['Marks >= 50 AND Marks <= 80','Marks > 50 AND Marks < 80','Marks >= 50 OR Marks <= 80','Marks IN (50, 80)'], x:'BETWEEN includes both end values.' },
    { id:'m13', l:'D', tp:'join', q:'Table T1 has 4 rows and 3 columns. Table T2 has 5 rows and 4 columns. The degree and cardinality of their Cartesian product are', o:['7 and 20','20 and 7','12 and 9','7 and 9'], x:'Degrees add (3 + 4 = 7) and cardinalities multiply (4 × 5 = 20).' },
    { id:'m14', l:'D', tp:'func', q:'What is the output?', s:"SELECT LEFT('pandas.csv', INSTR('pandas.csv', '.') - 1);", o:['pandas','pandas.','csv','panda'], x:'INSTR gives 7, so LEFT takes the first 6 characters.' },
    { id:'m15', l:'D', tp:'group', q:'Which query lists the cities that have more than 2 students?', o:['SELECT City FROM STUDENT GROUP BY City HAVING COUNT(*) > 2;','SELECT City FROM STUDENT WHERE COUNT(*) > 2 GROUP BY City;','SELECT City FROM STUDENT HAVING City > 2;','SELECT City FROM STUDENT GROUP BY COUNT(*) > 2;'], x:'A condition on a group needs HAVING, after GROUP BY.' },
    { id:'m16', l:'D', tp:'group', q:'In which order must these clauses be written?', o:['WHERE, GROUP BY, HAVING, ORDER BY','GROUP BY, WHERE, HAVING, ORDER BY','WHERE, HAVING, GROUP BY, ORDER BY','ORDER BY, WHERE, GROUP BY, HAVING'], x:'Filter rows, make groups, filter groups, then sort.' } ] },
  { id: 'fib', t: 'Fill in the blanks', n: 'Capital or small letters do not matter.', q: [
    { id:'f1', l:'E', tp:'dbms', q:'The number of tuples in a relation is called its ____.', a:['cardinality'], x:'Rows give cardinality; columns give degree.' },
    { id:'f2', l:'E', tp:'cmds', q:'The SQL command ____ INTO adds new rows to a table.', a:['insert','insert into'], x:'INSERT INTO table VALUES (…);' },
    { id:'f3', l:'E', tp:'select', q:'The keyword ____ is used with SELECT to remove duplicate values from the result.', a:['distinct'], x:'SELECT DISTINCT City FROM STUDENT;' },
    { id:'f4', l:'A', tp:'dbms', q:'An attribute of one table that refers to the primary key of another table is a ____ key.', a:['foreign','foreign key'], x:'It links the child table to the parent table.' },
    { id:'f5', l:'A', tp:'func', q:"SELECT LENGTH(TRIM('  SQL  ')); displays ____.", a:['3','three'], x:'TRIM removes the outer spaces, which leaves three letters.' },
    { id:'f6', l:'A', tp:'select', q:'To list employees who have no bonus recorded, write WHERE Bonus ____ NULL.', a:['is'], x:'NULL is never equal to anything, so = does not work.' },
    { id:'f7', l:'D', tp:'func', q:'SELECT MOD(17, 5) * POWER(2, 3); displays ____.', a:['16','16.0','sixteen'], x:'17 ÷ 5 leaves 2, and 2 × 8 = 16.' },
    { id:'f8', l:'D', tp:'join', q:'Listing two tables in FROM without a join condition gives their ____ product.', a:['cartesian','cross','cartesian product'], x:'Every row of one table is paired with every row of the other.' } ] },
  { id: 'ar', t: 'Assertion and reasoning', n: 'Read both statements, then choose how they are related.', q: [
    { id:'r1', l:'E', tp:'dbms', A:'A primary key column cannot contain NULL.', R:'A primary key must identify every row of the table.', k:0, x:'A row with no key value could not be identified, so R explains A.' },
    { id:'r2', l:'A', tp:'dbms', A:'A table can have more than one candidate key.', R:'A table can have more than one primary key.', k:2, x:'Many candidates may exist, but only one primary key is chosen.' },
    { id:'r3', l:'A', tp:'group', A:'COUNT(*) and COUNT(Marks) can give different answers for the same table.', R:'COUNT(column) ignores NULL values.', k:0, x:'The difference is exactly the number of NULLs in Marks.' },
    { id:'r4', l:'A', tp:'group', A:'HAVING is used to put a condition on groups.', R:'ORDER BY sorts in ascending order by default.', k:1, x:'Both are true, but sorting has nothing to do with filtering groups.' },
    { id:'r5', l:'D', tp:'group', A:'SELECT City FROM STUDENT WHERE AVG(Marks) > 80 GROUP BY City; is a valid query.', R:'WHERE filters individual rows before any groups are formed.', k:3, x:'An aggregate cannot be used in WHERE; the condition belongs in HAVING.' },
    { id:'r6', l:'D', tp:'join', A:'If both tables have a column named HouseID, it should be written as STUDENT.HouseID in an equi join.', R:'Without the table name, the reference to the column is ambiguous.', k:0, x:'MySQL cannot tell which table’s column is meant, so R explains A.' } ] },
  { id: 'short', t: 'Short answer', n: 'Write two or three lines. The app looks for the key points; your teacher can change the marks in the report.', q: [
    { id:'s1', l:'E', tp:'basics', m:2, q:'Differentiate between CHAR and VARCHAR.', g:[['Says CHAR has a fixed length','fix(ed)?|same (length|size)|pad|constant'],['Says VARCHAR has a variable length','variabl|varying|varies|as (much|many)|only (the|what)|not fixed|flexib|changeable']], x:'CHAR(n) stores text of fixed length and pads shorter values with spaces. VARCHAR(n) is variable length and uses only as much space as the text needs.' },
    { id:'s2', l:'E', tp:'dbms', m:2, q:'Write any two advantages of using a DBMS.', any:2, g:[['Reduces redundancy','redundan|duplicat|repeat|repetit'],['Avoids inconsistency','consisten'],['Security','secur|unauthori[sz]ed|password|access right|privacy'],['Data sharing','shar(e|ed|ing)|many users|multiple users|concurren'],['Integrity','integrity|accura|valid'],['Backup and recovery','back ?-?up|recover'],['Fast access to data','fast|quick|easy to (search|find|retriev|access)|efficien']], x:'Any two: less redundancy, no inconsistency, data sharing, security, data integrity, backup and recovery.' },
    { id:'s3', l:'A', tp:'group', m:2, q:'Differentiate between the WHERE and HAVING clauses.', g:[['WHERE works on individual rows','where[\\s\\S]*\\b(row|record|tuple|before|individual|each)'],['HAVING works on groups','having[\\s\\S]*\\b(group|aggregate|after)|(group|aggregate)[\\s\\S]*having']], x:'WHERE filters individual rows before grouping and cannot use aggregate functions. HAVING filters groups after GROUP BY and can use aggregate functions.' },
    { id:'s4', l:'A', tp:'dbms', m:2, q:'What is a foreign key? Why is it used?', g:[['Refers to the primary key of another table','primary key|(another|other|parent|second) (table|relation)'],['Used to link tables or keep integrity','link|connect|relat(e|es|ed|ing|ionship)\\b|join|integrity|valid']], x:'A foreign key is an attribute whose values come from the primary key of another table. It links the two tables and maintains referential integrity.' },
    { id:'s5', l:'D', tp:'group', m:2, q:'Aman’s query gives an error. State the reason and write the corrected query.', s:'SELECT City, COUNT(*) FROM STUDENT\nWHERE COUNT(*) > 2 GROUP BY City;', g:[['Gives the reason',"aggregate|group function|where (clause )?(can ?not|can.?t|does ?n.?t|works?|filters?|is)|before (the )?group|(can ?not|can.?t)[\\s\\S]*where"],['Corrected query uses HAVING after GROUP BY','group\\s+by\\s+city\\s+having\\s+count\\s*\\(\\s*(\\*|city)\\s*\\)\\s*>\\s*2']], x:'An aggregate function cannot be used in WHERE, because WHERE runs before the groups are made. Corrected: SELECT City, COUNT(*) FROM STUDENT GROUP BY City HAVING COUNT(*) > 2;' } ] },
  { id: 'prac', t: 'Practical SQL', n: 'Use the tables EMP and DEPT. Run your query as many times as you like, then submit it once.', db: 'emp', q: [
    { id:'p1', l:'E', tp:'select', m:3, sq:1, q:'Display the name and salary of employees who work in Sharjah and earn more than 8000, highest salary first.', sql:"SELECT EName, Salary FROM EMP WHERE City = 'Sharjah' AND Salary > 8000 ORDER BY Salary DESC;", ordered:1, need:['where','order\\s+by'], hidden:EMP_NEW },
    { id:'p2', l:'A', tp:'func', m:3, sq:1, q:'For employees who joined in 2020 or later, display the employee number, the first three letters of the name in capitals, and the name of the month of joining.', sql:'SELECT EmpNo, UCASE(LEFT(EName,3)), MONTHNAME(DOJ) FROM EMP WHERE YEAR(DOJ) >= 2020;', need:['ucase|upper','left|mid|substr','monthname'], hidden:EMP_NEW },
    { id:'p3', l:'A', tp:'cmds', m:3, sq:1, q:'Increase the salary by 10% for the employees of the IT department whose bonus is NULL.', sql:"UPDATE EMP SET Salary = Salary * 1.1 WHERE Dept = 'IT' AND Bonus IS NULL;", check:'SELECT * FROM EMP ORDER BY EmpNo', need:['update\\s+emp','is\\s+null'], hidden:EMP_NEW },
    { id:'p4', l:'D', tp:'group', m:3, sq:1, q:'Display each department with its average salary rounded to 2 decimal places, only for departments whose average salary is above 8100.', sql:'SELECT Dept, ROUND(AVG(Salary),2) FROM EMP GROUP BY Dept HAVING AVG(Salary) > 8100;', need:['group\\s+by','having','round'], hidden:EMP_NEW },
    { id:'p5', l:'D', tp:'join', m:3, sq:1, q:'Display the employee name, department and manager of everyone who works on floor 2, in alphabetical order of employee name.', sql:'SELECT EName, EMP.Dept, Manager FROM EMP, DEPT WHERE EMP.Dept = DEPT.Dept AND Floor = 2 ORDER BY EName;', ordered:1, need:['dept','join|where','order\\s+by'], hidden:EMP_NEW } ] },
  { id: 'case', t: 'Case based', n: 'Three cases of 5 marks each.', cases: [
    { t:'The school library', db:'lib', p:'The library keeps its records in two tables, BOOK and ISSUE.', q:[
      { id:'c1', l:'E', tp:'dbms', q:'The foreign key in the table ISSUE is ____.', a:['bookid','issue.bookid','book id'], x:'BookID in ISSUE refers to the primary key of BOOK.' },
      { id:'c2', l:'E', tp:'dbms', q:'The cardinality of the table BOOK is ____.', a:['6','six'], x:'BOOK has 6 rows.' },
      { id:'c3', l:'E', tp:'select', m:1, sq:1, q:'Write a query to display the titles of books priced above 100.', sql:'SELECT Title FROM BOOK WHERE Price > 100;', need:['where'], hidden:"INSERT INTO BOOK VALUES ('B107','Chess Moves','Sports',130,2),('B108','Birds of Arabia','Science',100,2);" },
      { id:'c4', l:'A', tp:'group', m:2, sq:1, q:'Write a query to display each subject with the total quantity of books in it.', sql:'SELECT Subject, SUM(Qty) FROM BOOK GROUP BY Subject;', need:['sum','group\\s+by'], hidden:"INSERT INTO BOOK VALUES ('B107','Chess Moves','Sports',130,2),('B108','Birds of Arabia','Science',100,2);" } ] },
    { t:'Sports day', db:'sport', p:'The sports department records its athletes in the table ATHLETE.', q:[
      { id:'c5', l:'A', tp:'group', q:'SELECT COUNT(Points) FROM ATHLETE; displays ____.', a:['5','five'], x:'Chirag’s Points is NULL, so it is not counted.' },
      { id:'c6', l:'D', tp:'func', q:'What is the output?', s:"SELECT LEFT(Name, INSTR(Name, ' ') - 1) FROM ATHLETE WHERE ID = 5;", o:['Ehsan','Malik','Ehsan Malik','Ehsa'], x:'The space is at position 6, so LEFT takes 5 characters.' },
      { id:'c7', l:'A', tp:'func', m:1, sq:1, q:'Write a query to display, in capital letters, the names of athletes who joined in September of any year.', sql:'SELECT UPPER(Name) FROM ATHLETE WHERE MONTH(JoinDate) = 9;', need:['upper|ucase'], hidden:"INSERT INTO ATHLETE VALUES (7,'Gokul Raj','Red','Chess',20,'2023-09-01');" },
      { id:'c8', l:'D', tp:'group', m:2, sq:1, q:'Write a query to display each team with its highest points, starting with the highest.', sql:'SELECT Team, MAX(Points) FROM ATHLETE GROUP BY Team ORDER BY MAX(Points) DESC;', ordered:1, need:['max','group\\s+by','order\\s+by'], hidden:"INSERT INTO ATHLETE VALUES (7,'Gokul Raj','Red','Chess',99,'2023-09-01');" } ] },
    { t:'Flight bookings', db:'fly', p:'A travel desk uses two tables, FLIGHT and BOOKING.', q:[
      { id:'c9', l:'A', tp:'join', q:'SELECT * FROM FLIGHT, BOOKING; displays ____ rows.', a:['24','twenty four','twenty-four'], x:'4 flights × 6 bookings = 24.' },
      { id:'c10', l:'A', tp:'cmds', m:1, sq:1, q:'Write a command to add booking 507 on flight AE44 for Rayan, 2 seats.', sql:"INSERT INTO BOOKING VALUES (507,'AE44','Rayan',2);", check:'SELECT * FROM BOOKING ORDER BY BNo', need:['insert'] },
      { id:'c11', l:'A', tp:'cmds', m:1, sq:1, q:'Write a command to add a column Status of type VARCHAR(10) to the table BOOKING.', sql:'ALTER TABLE BOOKING ADD Status VARCHAR(10);', check:'SELECT * FROM BOOKING ORDER BY BNo', heads:1, need:['alter\\s+table','varchar\\s*\\(\\s*10'] },
      { id:'c12', l:'D', tp:'join', m:2, sq:1, q:'Write a query to display each destination with the total seats booked, only for destinations with more than 5 seats booked.', sql:'SELECT Dest, SUM(Seats) FROM FLIGHT, BOOKING WHERE FLIGHT.FNo = BOOKING.FNo GROUP BY Dest HAVING SUM(Seats) > 5;', need:['sum','group\\s+by','having'], hidden:"INSERT INTO BOOKING VALUES (508,'AE44','Omar',8);" } ] } ] }
];
for (const s of SECTIONS) { s.all = s.q || s.cases.flatMap(c => c.q.map(q => Object.assign(q, { db: c.db }))); for (const q of s.all) { q.max = q.m = q.m || 1; q.sec = s.id; q.db = q.db || s.db; } s.max = s.all.reduce((a, q) => a + q.m, 0); }
const ALLQ = SECTIONS.flatMap(s => s.all);

const PRESETS = [
  ['Show a table', 'SELECT * FROM STUDENT;'], ['Structure', 'DESC STUDENT;'], ['Pattern', "SELECT Name, City FROM STUDENT WHERE Name LIKE '%n';"],
  ['Group', 'SELECT HouseID, COUNT(*), MAX(Marks) FROM STUDENT GROUP BY HouseID;'], ['Join', 'SELECT Name, HouseName FROM STUDENT NATURAL JOIN HOUSE;'],
  ['Date', 'SELECT Name, DAYNAME(DOB) FROM STUDENT WHERE YEAR(DOB) = 2009;']
];
if (typeof module !== 'undefined') module.exports = { DBS, SECTIONS, ALLQ, CARDS, PICK, PRESETS };
