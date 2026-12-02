import {render,screen,fireEvent} from '@testing-library/react';
import {describe,it,expect} from 'vitest';
import {Lab} from './Lab';
import {QuestionCard,Quiz} from './Learning';
import {questions,score} from './content';
import App from './App';
describe('interactive lab',()=>{
 it('changes preset, index ordering and comparison',()=>{render(<Lab/>);fireEvent.change(screen.getByLabelText('Scenario'),{target:{value:'3'}});expect(screen.getByRole('status')).toHaveTextContent('0 prefix parts; 30 candidates; 10 returned rows');fireEvent.click(screen.getByLabelText('Move added_date up in Index A'));expect(screen.getByRole('status')).toHaveTextContent('1 prefix parts; 10 candidates');fireEvent.click(screen.getByText('Compare indexes'));expect(screen.getByLabelText('Index B preset')).toBeInTheDocument()});
 it('query controls change results and flag invalid input',()=>{render(<Lab/>);fireEvent.change(screen.getByLabelText('Condition 1 value'),{target:{value:'No such category'}});expect(screen.getByRole('status')).toHaveTextContent('0 candidates; 0 returned');fireEvent.change(screen.getByLabelText('Condition 1 value'),{target:{value:''}});expect(screen.getByRole('alert')).toHaveTextContent('nonempty')});
 it('walkthrough next, previous, run, pause and reset',()=>{render(<Lab visualizer/>);fireEvent.click(screen.getByLabelText('Next step'));expect(screen.getByText('2 / 8 · Analyze the query')).toBeInTheDocument();fireEvent.click(screen.getByLabelText('Previous step'));fireEvent.click(screen.getByRole('button',{name:'Run'}));expect(screen.getByRole('button',{name:'Pause'})).toBeInTheDocument();fireEvent.click(screen.getByRole('button',{name:'Pause'}));fireEvent.click(screen.getByRole('button',{name:'Reset'}));expect(screen.getByText('1 / 8 · Read the index')).toBeInTheDocument()});
});
describe('assessment and persistence',()=>{
 it('hides feedback until submitted, explains errors, allows retry',()=>{render(<QuestionCard item={questions[0]}/>);expect(screen.queryByText(questions[0].explanation)).not.toBeInTheDocument();fireEvent.click(screen.getAllByRole('radio')[0]);fireEvent.click(screen.getByText('Check answer'));expect(screen.getByRole('status')).toHaveTextContent('Not quite.');fireEvent.click(screen.getByText('Try again'));expect(screen.queryByRole('status')).not.toBeInTheDocument()});
 it('scores exact answers',()=>{expect(score({0:1,1:2,2:0})).toBe(2);expect(score(Object.fromEntries(questions.map((q,i)=>[i,q.answer])))).toBe(15)});
 it('quiz saves answers and does not reveal correctness',()=>{render(<Quiz/>);fireEvent.click(screen.getAllByRole('radio')[1]);expect(JSON.parse(localStorage.getItem('indexlab-v2-quiz-answers')!)).toEqual({'0':1});expect(screen.queryByText(questions[0].explanation)).not.toBeInTheDocument()});
 it('persists theme, confirms reset and clears progress',()=>{localStorage.setItem('indexlab-completed','[0,1]');render(<App/>);fireEvent.click(screen.getByLabelText('Switch to light theme'));expect(localStorage.getItem('indexlab-theme')).toBe('"light"');fireEvent.click(screen.getByText('Reset progress'));expect(screen.getByRole('dialog')).toBeInTheDocument();fireEvent.click(screen.getByText('Reset all progress'));expect(localStorage.getItem('indexlab-completed')).toBe('[]')});
});


