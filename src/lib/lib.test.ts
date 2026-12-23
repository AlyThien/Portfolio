import assert from 'node:assert/strict';
import { test } from 'node:test';
import { projects } from '../data/projects.ts';
import { aspects, comments, labelCounts, results, TOTAL_COMMENTS } from '../data/research.ts';
import { skillGroups } from '../data/skills.ts';
import { parseContact } from './contact.ts';
import { hasPlaceholder, splitPlaceholders, visibleItems } from './placeholders.ts';

const valid = { name: 'An', email: 'an@example.com', subject: 'Hello', message: 'A long enough message.' };

test('accepts a complete contact message and trims it', () => {
  const { message, errors } = parseContact({ ...valid, name: '  An ' });
  assert.deepEqual(errors, {});
  assert.equal(message.name, 'An');
});

test('reports every missing field, even when the input is not an object', () => {
  for (const input of [null, 'text', {}, { name: 5 }]) {
    assert.deepEqual(Object.keys(parseContact(input).errors).sort(), ['email', 'message', 'name', 'subject']);
  }
});

test('rejects bad emails and oversized text', () => {
  for (const email of ['an', 'an@', 'an@x', 'a n@x.com']) assert.ok(parseContact({ ...valid, email }).errors.email);
  assert.ok(parseContact({ ...valid, message: 'x'.repeat(5001) }).errors.message);
});

test('removes line breaks from single-line fields', () => {
  assert.equal(parseContact({ ...valid, subject: 'Hi\r\nBcc: x@y.zz' }).message.subject, 'Hi Bcc: x@y.zz');
});

test('finds, splits and hides placeholders', () => {
  assert.ok(hasPlaceholder({ a: ['[JOB TITLE]'] }));
  assert.ok(!hasPlaceholder('[lower case] and plain text'));
  assert.deepEqual(splitPlaceholders('Lead. [YOUR ROLE]'), ['Lead. ', '[YOUR ROLE]', '']);
  assert.deepEqual(visibleItems(['done', '[TODO ITEM]'], false), ['done']);
  assert.equal(visibleItems(['done', '[TODO ITEM]'], true).length, 2);
});

test('label counts add up to the size of the dataset for every aspect', () => {
  for (const aspect of aspects) {
    assert.equal(Object.values(labelCounts[aspect]).reduce((a, b) => a + b), TOTAL_COMMENTS, aspect);
  }
});

test('the published averages match the per-aspect scores', () => {
  const average = results.at(-1)!;
  average.scores.forEach((score, model) => {
    const mean = results.slice(0, -1).reduce((sum, row) => sum + row.scores[model], 0) / (results.length - 1);
    assert.ok(Math.abs(mean - score) < 0.001, `${model}: ${mean}`);
  });
});

test('skills point at projects that exist, or carry a note', () => {
  const slugs = new Set(projects.map((project) => project.slug));
  for (const skill of skillGroups.flatMap((group) => group.skills)) {
    assert.ok(skill.note || skill.projects?.length, skill.name);
    skill.projects?.forEach((slug) => assert.ok(slugs.has(slug), `${skill.name}: ${slug}`));
  }
  assert.ok(comments.every((comment) => Object.keys(comment.labels).length > 0));
});
