<!-- markdownlint-disable no-inline-html no-emphasis-as-heading first-line-h1 -->
# brave-citations

<div align="center">

![brave-citations Banner](./assets/brave_citations.png)

</div>

`brave-citations` is a tiny JavaScript bookmarklet that removes inline citation SVGs from the AI-generated search results on `search.brave.com`.

## Why?

The AI-powered search results from Brave Search are usually very good, and I regularly copy and paste or screenshot the results. The inline citations are fantastic if you're actively researching a topic, but they present an issue when you're sharing the results.

In a screenshot, the link icons can't be clicked or otherwise referenced. They're just clutter that distracts from the text you're trying to capture. If you copy and paste the text, characters get inserted in place of the icon, resulting in odd formatting that needs to be cleaned up.

This bookmarklet solves these problems by allowing you to toggle the inline references on and off.

## Installation

Make a new bookmark on your bookmark bar with the following URL:

```js
javascript:!function()%7Bconst%20t%3D%22hide-inline-citations%22%2Cn%3Ddocument.getElementById(t)%3Bif(n)return%20void%20n.remove()%3Bconst%20e%3Ddocument.createElement(%22style%22)%3Be.id%3Dt%2Ce.textContent%3D%22button.inline-citation%20%7B%20display%3A%20none%20!important%3B%20%7D%22%2Cdocument.head.appendChild(e)%7D()%3B
```

![Add Bookmark](./assets/add_bookmark.png)

![Bookmarklet Added](./assets/bookmarklet_added.png)

## Usage

The bookmarklet only activates when you click it, so search results look the same as they normally would. When you click the bookmarklet once, the inline citations disappear, allowing you to take a screenshot or copy and paste the text. Click the bookmarklet again, and the citations reappear so they can be used for navigation.

None of these changes are permanent - simply reload the page, and all modifications made by the bookmarklet will be gone.

## Example

![Citations Before](./assets/before.png)
![Citations After](./assets/after.png)

## Legal

This project is neither endorsed by nor affiliated with Brave Software, Inc., or any of its subsidiaries, affiliates, or assigns. "Brave" is a trademark of Brave Software, Inc. The use of the word "brave" is meant to describe the repository's contents and is solely used to illustrate its use with the Brave search engine.

brave-citations is distributed under the MIT License. See the
[LICENSE](LICENSE) file for more details.
