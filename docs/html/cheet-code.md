# Inline elements
<a>Link</a> 
<img>Image</img> 
<span>Inline container</span>
<em>Emphasize text</em>
<i>Italic text</i>
<b>Bold</b>
<strong>Important text</strong>
<mark>Highlight</mark>
<s>Strikethrough text</s>
<sub>Subscript</sub>
<small>Small text</small>
<address>Address</address>
<cite>Textual Citation</cite>  
<sup>Superscript</sup>
<q>Inline quotation</q>
<br> Line break
<wbr> A possible line break
<time>Date</time>
<code>Code format</code>
<audio>Audio</audio>
<video>Video</video>

# Block Elements
<p>A simple paragraph</p>
<blockquote>An extended quotation</blockquote>
<details>Additional Information</details>
<ul>Unordered list</ul>
<ol>Ordered List</ol>
<dl>Definition List</dl>
<dt>Inside dl</dt>
<dd>Inside dt</dd>
<hr> Horizontal rule
<h1>Heading 1</h1>
<h2>Heading 2</h2>
<h3>Heading 3</h3>
<h4>Heading 4</h4>
<h5>Heading 5</h5>
<h6>Heading 6</h6>

<!-- Comment -->

<input> 2 type URL & E-mail: <input type="URL"> or <input type="email">

# Validation-related attributes
## Attribute
1. Pattern - TExt, Search, URL, Tel, E-mail, PAssword
2. min, max - range, number, date, month, week, datetime-local, time
3. required = text, search, url, tel, email, password, date, datetime-local, month, week, time, number, checkbox, radio, file
4. step = month, week, datetime-local, time, range, number
5. minlength, maxlength - text, search, url, tel, email, password

# Metadata content
<base>
<link>
<meta>
<noscript></noscript>
<script></script>
<style></style>
<template></template>
<title></title>

# Flow content - Inside the body
<a>
<abbr></abbr>
<address></address>
<article></article>
<aside></aside>
<audio></audio>
<b></b>
<bdi></bdi>
<bdo></bdo>
<blockquote></blockquote>
<br>
<button></button>
<canvas></canvas>
<cite></cite>
<code></code>
<data></data>
<datalist>
<del>
<details>
<dfn>
<dialog>
<div>
<dl>
<em>
<embed>
<fieldset>
<figure>
<footer>
<form>
<geolocation>
<h1>-<h6>
<header>
<hgroup>
<hr>
<i>
<iframe>
<img>
<input>
<ins>
<kbd>
<label>
<main>
<map>
<mark>
<math>
<menu>
<meter>
<nav>
<noscript>
<object>
<ol>
<output>
<p>
<picture>
<pre>
<progress>
<q>
<ruby>
<s>
<samp>
<script>
<search>
<section>
<select>
<slot>
<small>
<span>
<strong>
<style>
<sub>
<sup>
<svg>
<table>
<template>
<textarea>
<time>
<u>
<ul>
<var>
<video>
<wbr>
<area>, if it is a descendant of a <map> element
<link>, if the itemprop attribute is present
<meta>, if the itemprop attribute is present

# Section
<article>
<aside>
<nav>
<section>

# Heading
<h1>-<h6>
<hgroup>

# Phrasing
<abbr>
<audio>
<b>
<bdi>
<bdo>
<br>
<button>
<canvas>
<cite>
<code>
<data>
<datalist>
<dfn>
<em>
<embed>
<i>
<iframe>
<img>
<input>
<kbd>
<label>
<mark>
<math>
<meter>
<noscript>
<object>
<output>
<picture>
<progress>
<q>
<ruby>
<s>
<samp>
<script>
<select>
<slot>
<small>
<span>
<strong>
<sub>
<sup>
<svg>
<template>
<textarea>
<time>
<u>
<var>
<video>
<wbr>
<a>, if it contains only phrasing content
<area>, if it is a descendant of a <map> element
<del>, if it contains only phrasing content
<ins>, if it contains only phrasing content
<link>, if the itemprop attribute is present
<map>, if it contains only phrasing content
<meta>, if the itemprop attribute is present

# Embedded
<audio>
<canvas>
<embed>
<iframe>
<img>
<math>
<object>
<picture>
<svg>
<video>

# Interactive
<button>
<details>
<embed>
<iframe>
<label>
<select>
<textarea>
<a>, if the href attribute is present
<audio>, if the controls attribute is present
<img>, if the usemap attribute is present
<input>, if the type attribute is not in the hidden state
<object>, if the usemap attribute is present
<video>, if the controls attribute is present

# Palpable content
<a>
<abbr>
<address>
<article>
<aside>
<b>
<bdi>
<bdo>
<blockquote>
<button>
<canvas>
<cite>
<code>
<data>
<del>
<details>
<dfn>
<div>
<em>
<embed>
<fieldset>
<footer>
<figure>
<form>
<iframe>
<img>
<ins>
<kbd>
<label>
<main>
<map>
<mark>
<math>
<meter>
<nav>
<object>
<p>
<picture>
<pre>
<progress>
<q>
<ruby>
<s>
<samp>
<search>
<section>
<select>
<small>
<span>
<strong>
<sub>
<sup>
<svg>
<table>
<textarea>
<time>
<u>
<var>
<video>
Some elements belong to this category only under specific conditions:

<audio>, if the controls attribute is present
<dl>, if the element's children include at least one name-value group
<input>, if the type attribute is not in the hidden state
<ol>, if its children include at least one <li> element
<ul>, if its children include at least one <li> element

# Elements without a category
<caption>
<col>
<colgroup>
<dd>
<dt>
<figcaption>
<head>
<html>
<legend>
<li>
<optgroup>
<option>
<param>
<rb>
<rp>
<rt>
<rtc>
<source>
<tbody>
<tfoot>
<th>
<thead>
<tr>
<track>

# Script supporting elements
<script></script>
<template>

# Form Associated Content
<button>
<fieldset>
<input>
<object>
<output>
<select>
<textarea>
<img></img>

listed
Elements that are listed in the HTMLFormElement.elements and HTMLFieldSetElement.elements collections. Includes <button>, <fieldset>, <input>, <object>, <output>, <select>, and <textarea>.

submittable
Elements that can be used for constructing the form data set when the form is submitted. Includes <button>, <input>, <select>, and <textarea>.

resettable
Elements that can be affected when a form is reset. Includes <input>, <output>, <select>, and <textarea>.

autocapitalize-and-autocorrect-inheriting
Elements that inherit the autocapitalize and autocorrect attributes from their form owner. Includes <button>, <fieldset>, <input>, <output>, <select>, and <textarea>.

labelable
Elements that can be associated with <label> elements. Includes <button>, <input> (all types other than hidden), <meter>, <output>, <progress>, <select>, and <textarea>.

# Transparent content model
<ruby>
  <ins>
    <rt></rt>
  </ins>
</ruby>

# Global Attributes
itemid – The unique, global identifier of an item.

itemprop – Used to add properties to an item. Every HTML element may have an itemprop attribute specified, where an itemprop consists of a name and value pair.

itemref – Properties that are not descendants of an element with the itemscope attribute can be associated with the item using an itemref. itemref provides a list of element ids (not itemids) with additional properties elsewhere in the document.

itemscope – The itemscope attribute (usually) works along with itemtype to specify that the HTML contained in a block is about a particular item. The itemscope attribute creates the Item and defines the scope of the itemtype associated with it. The itemtype attribute is a valid URL of a vocabulary (such as schema.org) that describes the item and its properties context.

itemtype – Specifies the URL of the vocabulary that will be used to define itemprop's (item properties) in the data structure. The itemscope attribute is used to set the scope of where in the data structure the vocabulary set by itemtype will be active.

