export interface Question {prompt:string;options:string[];answer:number;explanation:string;concept:string;lesson:number;hint:string}
import {questions} from './quizQuestions';
export {questions};
export const lessons=[
 {title:'Why indexes exist',objective:'Separate a full scan from a targeted search.',body:'An index is an extra ordered structure that helps find records. A table scan checks every record; a suitable index narrows the entries to inspect. The index still costs space and work to maintain.',task:'Run the Books query. Compare the 30 table records with the 6 candidate index entries.',preset:0,check:14},
 {title:'From single to composite',objective:'Recognize a composite key as an ordered tuple.',body:'INDEX(category) groups products by category. Adding added_date orders each category by date. Adding price breaks ties inside the same category and date. Multiple columns form one key, not separate independent indexes.',task:'Choose a single-column, two-column, then three-column index. Look at which ties become ordered.',preset:0,check:1},
 {title:'Order matters',objective:'Read and change lexicographic key order.',body:'Compare the first key part first. Only when it ties do you compare the next part. Just like surname followed by given name, switching the fields changes which records sit together.',task:'Move added_date to the first position. Observe how categories now repeat inside date groups.',preset:12,check:1},
 {title:'The leftmost-prefix rule',objective:'Find a consecutive prefix starting at the first key.',body:'For INDEX(A, B, C), the conventional prefixes are A, A-B, and A-B-C. B alone is not one. The index definition controls the order; rearranging AND predicates in SQL does not change it.',task:'Compare first column, full prefix, and missing first column presets. Watch the highlighted key parts.',preset:3,check:0},
 {title:'Equality, gaps, and ranges',objective:'Distinguish search bounds from additional filtering.',body:'Consecutive equalities narrow the search. A missing key part ends the prefix. In our basic single-interval model, a range also ends further extension. Later predicates still matter: they filter the candidate records.',task:'Choose Filter after range, then Missing middle column. Compare the prefix and amber filtered entries.',preset:7,check:5},
 {title:'Indexes and ORDER BY',objective:'Test ordering eligibility without predicting a chosen plan.',body:'With category fixed to Books, INDEX(category, added_date) can supply date order. Across all categories, dates restart and are not globally sorted. A compatible index may avoid an extra sort, but the optimizer decides whether to use it.',task:'Compare Category + date ordering with Date ordering across categories. Try DESC as well.',preset:9,check:7},
 {title:'Designing the right index',objective:'Choose key order for a real query pattern.',body:'Start with the workload: which filters and ordering occur together? Equality columns followed by a range often make useful bounds. Coverage can avoid fetching full rows, while wider indexes consume storage and increase insert/update maintenance.',task:'Compare category-first and date-first indexes for an equality-plus-range query. Explain the trade-off.',preset:6,check:10}
];
export const sources=[
 ['Multiple-Column Indexes','10.3.6','multiple-column-indexes','Conventional prefixes and ordered composite keys'],
 ['How MySQL Uses Indexes','10.3.1','mysql-indexes','Index access, covering access, and reverse ordering'],
 ['Range Optimization','10.2.1.2','range-optimization','Range boundaries, predicate order, and skip-scan eligibility'],
 ['ORDER BY Optimization','10.2.1.16','order-by-optimization','Constant leading keys, ordering eligibility, and filesort'],
 ['EXPLAIN Statement','15.8.2','explain','Reproducible plan inspection; ANALYZE executes the query'],
 ['CREATE INDEX Statement','15.1.15','create-index','Index definition syntax and key parts'],
 ['Index Condition Pushdown Optimization','10.2.1.6','index-condition-pushdown-optimization','Filtering indexed conditions before full-row reads']
];
export const sourceURL=(slug:string)=>`https://dev.mysql.com/doc/refman/8.4/en/${slug}.html`;
export function score(answers:Record<number,number>,items=questions){return items.filter((q,i)=>answers[i]===q.answer).length}
