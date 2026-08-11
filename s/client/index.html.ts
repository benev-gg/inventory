
import {template, html, socialCard, dataSvgEmoji} from "@e280/scute"

export default template(import.meta.url, async orb => html`
	<!doctype html>
	<html benev>
		<head>
			<meta charset="utf-8"/>
			<meta name="viewport" content="width=device-width,initial-scale=1"/>
			<meta name="darkreader-lock"/>

			<title>@benev/inventory</title>
			<link rel="icon" href="${dataSvgEmoji("🎒")}"/>
			<script type="module" src="${orb.hashurl("main.bundle.min.js")}"></script>

			<style data-theme>
				@layer reset, vars, x, app;
				@layer app {
					:root {
						color: #aaa;
						background: #000;
					}
				}
				${orb.inject("css/reset.css")}
				${orb.inject("css/vars.css")}
				${orb.inject("css/x.css")}
				${orb.inject("css/app.css")}
			</style>

			${socialCard({
				title: "🎒 @benev/inventory",
				description: "library for inventory-management in games",
				themeColor: "#ff3333",
			})}
		</head>
		<body>
			<header>
				<h1>@benev/inventory <span class=version>v${orb.packageVersion()}</span></h1>
				<p><button>open</button> tab or gamepad y</p>
			</header>
		</body>
	</html>
`)

