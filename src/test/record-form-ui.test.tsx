import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
vi.stubGlobal('ResizeObserver',class { observe(){} unobserve(){} disconnect(){} });
const save=vi.hoisted(()=>vi.fn());
vi.mock('@tanstack/react-start',()=>({useServerFn:()=>save}));
vi.mock('@/lib/tcms.functions',()=>({saveRecord:vi.fn()}));
vi.mock('@/lib/tcms.queries',()=>({choicesOptions:{queryKey:['choices'],queryFn:async()=>({})}}));
import { RecordForm } from '@/components/tcms/record-form';
afterEach(()=>{cleanup();save.mockReset();});
function openForm(){const close=vi.fn();render(<QueryClientProvider client={new QueryClient({defaultOptions:{queries:{retry:false},mutations:{retry:false}}})}><RecordForm moduleKey="agencies" open onOpenChange={close}/></QueryClientProvider>);return close;}
describe('Record form interaction states',()=>{
 it('disables repeat submissions while saving and closes after success',async()=>{
  let complete:(value:unknown)=>void=()=>{};
  save.mockImplementation(()=>new Promise(resolve=>{complete=resolve;}));const close=openForm();
  fireEvent.change(screen.getByRole('textbox',{name:'Agency name'}),{target:{value:'Center partner'}});
  fireEvent.click(screen.getByRole('button',{name:'Save record'}));
  await waitFor(()=>expect(screen.getByRole('button',{name:'Saving…'})).toBeDisabled());
  expect(screen.getByRole('textbox',{name:'Agency name'})).toBeDisabled();expect(save).toHaveBeenCalledTimes(1);
  complete({id:'saved'});await waitFor(()=>expect(close).toHaveBeenCalledWith(false));
 });
 it('keeps entered values and offers another save after an error',async()=>{
  save.mockRejectedValue(new Error('Unable to save right now.'));const close=openForm();
  fireEvent.change(screen.getByRole('textbox',{name:'Agency name'}),{target:{value:'Center partner'}});
  fireEvent.click(screen.getByRole('button',{name:'Save record'}));
  await waitFor(()=>expect(screen.getByRole('alert')).toHaveTextContent('Unable to save right now.'));
  expect(screen.getByRole('textbox',{name:'Agency name'})).toHaveValue('Center partner');
  expect(screen.getByRole('button',{name:'Save record'})).toBeEnabled();expect(close).not.toHaveBeenCalled();
 });
});
