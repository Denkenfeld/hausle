(function(){var w=null,css=".maplibregl-map{font:12px/20px Helvetica Neue,Arial,Helvetica,sans-serif;overflow:hidden;position:relative;-webkit-tap-highlight-color:rgb(0 0 0/0)}.maplibregl-canvas{left:0;position:absolute;top:0}.maplibregl-map:fullscreen{height:100%;width:100%}.maplibregl-ctrl-group button.maplibregl-ctrl-compass{touch-action:none}.maplibregl-canvas-container.maplibregl-interactive,.maplibregl-ctrl-group button.maplibregl-ctrl-compass{cursor:grab;-webkit-user-select:none;-moz-user-select:none;user-select:none}.maplibregl-canvas-container.maplibregl-interactive.maplibregl-track-pointer{cursor:pointer}.maplibregl-canvas-container.maplibregl-interactive:active,.maplibregl-ctrl-group button.maplibregl-ctrl-compass:active{cursor:grabbing}.maplibregl-canvas-container.maplibregl-touch-zoom-rotate,.maplibregl-canvas-container.maplibregl-touch-zoom-rotate .maplibregl-canvas{touch-action:pan-x pan-y}.maplibregl-canvas-container.maplibregl-touch-drag-pan,.maplibregl-canvas-container.maplibregl-touch-drag-pan .maplibregl-canvas{touch-action:pinch-zoom}.maplibregl-canvas-container.maplibregl-touch-zoom-rotate.maplibregl-touch-drag-pan,.maplibregl-canvas-container.maplibregl-touch-zoom-rotate.maplibregl-touch-drag-pan .maplibregl-canvas{touch-action:none}.maplibregl-canvas-container.maplibregl-touch-drag-pan.maplibregl-cooperative-gestures,.maplibregl-canvas-container.maplibregl-touch-drag-pan.maplibregl-cooperative-gestures .maplibregl-canvas{touch-action:pan-x pan-y}.maplibregl-ctrl-bottom-left,.maplibregl-ctrl-bottom-right,.maplibregl-ctrl-top-left,.maplibregl-ctrl-top-right{pointer-events:none;position:absolute;z-index:2}.maplibregl-ctrl-top-left{left:0;top:0}.maplibregl-ctrl-top-right{right:0;top:0}.maplibregl-ctrl-bottom-left{bottom:0;left:0}.maplibregl-ctrl-bottom-right{bottom:0;right:0}.maplibregl-ctrl{clear:both;pointer-events:auto;transform:translate(0)}.maplibregl-ctrl-top-left .maplibregl-ctrl{float:left;margin:10px 0 0 10px}.maplibregl-ctrl-top-right .maplibregl-ctrl{float:right;margin:10px 10px 0 0}.maplibregl-ctrl-bottom-left .maplibregl-ctrl{float:left;margin:0 0 10px 10px}.maplibregl-ctrl-bottom-right .maplibregl-ctrl{float:right;margin:0 10px 10px 0}.maplibregl-ctrl-group{background:#fff;border-radius:4px}.maplibregl-ctrl-group:not(:empty){box-shadow:0 0 0 2px rgba(0,0,0,.1)}@media (forced-colors:active){.maplibregl-ctrl-group:not(:empty){box-shadow:0 0 0 2px ButtonText}}.maplibregl-ctrl-group button{background-color:transparent;border:0;box-sizing:border-box;cursor:pointer;display:block;height:29px;outline:none;padding:0;width:29px}.maplibregl-ctrl-group button+button{border-top:1px solid #ddd}.maplibregl-ctrl button .maplibregl-ctrl-icon{background-position:50%;background-repeat:no-repeat;display:block;height:100%;width:100%}@media (forced-colors:active){.maplibregl-ctrl-icon{background-color:transparent}.maplibregl-ctrl-group button+button{border-top:1px solid ButtonText}}.maplibregl-ctrl button::-moz-focus-inner{border:0;padding:0}.maplibregl-ctrl-attrib-button:focus,.maplibregl-ctrl-group button:focus{box-shadow:0 0 2px 2px #0096ff}.maplibregl-ctrl button:disabled{cursor:not-allowed}.maplibregl-ctrl button:disabled .maplibregl-ctrl-icon{opacity:.25}.maplibregl-ctrl button:not(:disabled):hover{background-color:rgb(0 0 0/5%)}.maplibregl-ctrl-group button:focus:focus-visible{box-shadow:0 0 2px 2px #0096ff}.maplibregl-ctrl-group button:focus:not(:focus-visible){box-shadow:none}.maplibregl-ctrl-group button:focus:first-child{border-radius:4px 4px 0 0}.maplibregl-ctrl-group button:focus:last-child{border-radius:0 0 4px 4px}.maplibregl-ctrl-group button:focus:only-child{border-radius:inherit}.maplibregl-ctrl button.maplibregl-ctrl-zoom-out .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%23333' viewBox='0 0 29 29'%3E%3Cpath d='M10 13c-.75 0-1.5.75-1.5 1.5S9.25 16 10 16h9c.75 0 1.5-.75 1.5-1.5S19.75 13 19 13z'/%3E%3C/svg%3E\")}.maplibregl-ctrl button.maplibregl-ctrl-zoom-in .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%23333' viewBox='0 0 29 29'%3E%3Cpath d='M14.5 8.5c-.75 0-1.5.75-1.5 1.5v3h-3c-.75 0-1.5.75-1.5 1.5S9.25 16 10 16h3v3c0 .75.75 1.5 1.5 1.5S16 19.75 16 19v-3h3c.75 0 1.5-.75 1.5-1.5S19.75 13 19 13h-3v-3c0-.75-.75-1.5-1.5-1.5'/%3E%3C/svg%3E\")}@media (forced-colors:active){.maplibregl-ctrl button.maplibregl-ctrl-zoom-out .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%23fff' viewBox='0 0 29 29'%3E%3Cpath d='M10 13c-.75 0-1.5.75-1.5 1.5S9.25 16 10 16h9c.75 0 1.5-.75 1.5-1.5S19.75 13 19 13z'/%3E%3C/svg%3E\")}.maplibregl-ctrl button.maplibregl-ctrl-zoom-in .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%23fff' viewBox='0 0 29 29'%3E%3Cpath d='M14.5 8.5c-.75 0-1.5.75-1.5 1.5v3h-3c-.75 0-1.5.75-1.5 1.5S9.25 16 10 16h3v3c0 .75.75 1.5 1.5 1.5S16 19.75 16 19v-3h3c.75 0 1.5-.75 1.5-1.5S19.75 13 19 13h-3v-3c0-.75-.75-1.5-1.5-1.5'/%3E%3C/svg%3E\")}}@media (forced-colors:active) and (prefers-color-scheme:light){.maplibregl-ctrl button.maplibregl-ctrl-zoom-out .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' viewBox='0 0 29 29'%3E%3Cpath d='M10 13c-.75 0-1.5.75-1.5 1.5S9.25 16 10 16h9c.75 0 1.5-.75 1.5-1.5S19.75 13 19 13z'/%3E%3C/svg%3E\")}.maplibregl-ctrl button.maplibregl-ctrl-zoom-in .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' viewBox='0 0 29 29'%3E%3Cpath d='M14.5 8.5c-.75 0-1.5.75-1.5 1.5v3h-3c-.75 0-1.5.75-1.5 1.5S9.25 16 10 16h3v3c0 .75.75 1.5 1.5 1.5S16 19.75 16 19v-3h3c.75 0 1.5-.75 1.5-1.5S19.75 13 19 13h-3v-3c0-.75-.75-1.5-1.5-1.5'/%3E%3C/svg%3E\")}}.maplibregl-ctrl button.maplibregl-ctrl-fullscreen .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%23333' viewBox='0 0 29 29'%3E%3Cpath d='M24 16v5.5c0 1.75-.75 2.5-2.5 2.5H16v-1l3-1.5-4-5.5 1-1 5.5 4 1.5-3zM6 16l1.5 3 5.5-4 1 1-4 5.5 3 1.5v1H7.5C5.75 24 5 23.25 5 21.5V16zm7-11v1l-3 1.5 4 5.5-1 1-5.5-4L6 13H5V7.5C5 5.75 5.75 5 7.5 5zm11 2.5c0-1.75-.75-2.5-2.5-2.5H16v1l3 1.5-4 5.5 1 1 5.5-4 1.5 3h1z'/%3E%3C/svg%3E\")}.maplibregl-ctrl button.maplibregl-ctrl-shrink .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' viewBox='0 0 29 29'%3E%3Cpath d='M18.5 16c-1.75 0-2.5.75-2.5 2.5V24h1l1.5-3 5.5 4 1-1-4-5.5 3-1.5v-1zM13 18.5c0-1.75-.75-2.5-2.5-2.5H5v1l3 1.5L4 24l1 1 5.5-4 1.5 3h1zm3-8c0 1.75.75 2.5 2.5 2.5H24v-1l-3-1.5L25 5l-1-1-5.5 4L17 5h-1zM10.5 13c1.75 0 2.5-.75 2.5-2.5V5h-1l-1.5 3L5 4 4 5l4 5.5L5 12v1z'/%3E%3C/svg%3E\")}@media (forced-colors:active){.maplibregl-ctrl button.maplibregl-ctrl-fullscreen .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%23fff' viewBox='0 0 29 29'%3E%3Cpath d='M24 16v5.5c0 1.75-.75 2.5-2.5 2.5H16v-1l3-1.5-4-5.5 1-1 5.5 4 1.5-3zM6 16l1.5 3 5.5-4 1 1-4 5.5 3 1.5v1H7.5C5.75 24 5 23.25 5 21.5V16zm7-11v1l-3 1.5 4 5.5-1 1-5.5-4L6 13H5V7.5C5 5.75 5.75 5 7.5 5zm11 2.5c0-1.75-.75-2.5-2.5-2.5H16v1l3 1.5-4 5.5 1 1 5.5-4 1.5 3h1z'/%3E%3C/svg%3E\")}.maplibregl-ctrl button.maplibregl-ctrl-shrink .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%23fff' viewBox='0 0 29 29'%3E%3Cpath d='M18.5 16c-1.75 0-2.5.75-2.5 2.5V24h1l1.5-3 5.5 4 1-1-4-5.5 3-1.5v-1zM13 18.5c0-1.75-.75-2.5-2.5-2.5H5v1l3 1.5L4 24l1 1 5.5-4 1.5 3h1zm3-8c0 1.75.75 2.5 2.5 2.5H24v-1l-3-1.5L25 5l-1-1-5.5 4L17 5h-1zM10.5 13c1.75 0 2.5-.75 2.5-2.5V5h-1l-1.5 3L5 4 4 5l4 5.5L5 12v1z'/%3E%3C/svg%3E\")}}@media (forced-colors:active) and (prefers-color-scheme:light){.maplibregl-ctrl button.maplibregl-ctrl-fullscreen .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' viewBox='0 0 29 29'%3E%3Cpath d='M24 16v5.5c0 1.75-.75 2.5-2.5 2.5H16v-1l3-1.5-4-5.5 1-1 5.5 4 1.5-3zM6 16l1.5 3 5.5-4 1 1-4 5.5 3 1.5v1H7.5C5.75 24 5 23.25 5 21.5V16zm7-11v1l-3 1.5 4 5.5-1 1-5.5-4L6 13H5V7.5C5 5.75 5.75 5 7.5 5zm11 2.5c0-1.75-.75-2.5-2.5-2.5H16v1l3 1.5-4 5.5 1 1 5.5-4 1.5 3h1z'/%3E%3C/svg%3E\")}.maplibregl-ctrl button.maplibregl-ctrl-shrink .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' viewBox='0 0 29 29'%3E%3Cpath d='M18.5 16c-1.75 0-2.5.75-2.5 2.5V24h1l1.5-3 5.5 4 1-1-4-5.5 3-1.5v-1zM13 18.5c0-1.75-.75-2.5-2.5-2.5H5v1l3 1.5L4 24l1 1 5.5-4 1.5 3h1zm3-8c0 1.75.75 2.5 2.5 2.5H24v-1l-3-1.5L25 5l-1-1-5.5 4L17 5h-1zM10.5 13c1.75 0 2.5-.75 2.5-2.5V5h-1l-1.5 3L5 4 4 5l4 5.5L5 12v1z'/%3E%3C/svg%3E\")}}.maplibregl-ctrl button.maplibregl-ctrl-compass .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%23333' viewBox='0 0 29 29'%3E%3Cpath d='m10.5 14 4-8 4 8z'/%3E%3Cpath fill='%23ccc' d='m10.5 16 4 8 4-8z'/%3E%3C/svg%3E\")}@media (forced-colors:active){.maplibregl-ctrl button.maplibregl-ctrl-compass .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%23fff' viewBox='0 0 29 29'%3E%3Cpath d='m10.5 14 4-8 4 8z'/%3E%3Cpath fill='%23ccc' d='m10.5 16 4 8 4-8z'/%3E%3C/svg%3E\")}}@media (forced-colors:active) and (prefers-color-scheme:light){.maplibregl-ctrl button.maplibregl-ctrl-compass .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' viewBox='0 0 29 29'%3E%3Cpath d='m10.5 14 4-8 4 8z'/%3E%3Cpath fill='%23ccc' d='m10.5 16 4 8 4-8z'/%3E%3C/svg%3E\")}}.maplibregl-ctrl button.maplibregl-ctrl-terrain .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='22' fill='%23333' viewBox='0 0 22 22'%3E%3Cpath d='m1.754 13.406 4.453-4.851 3.09 3.09 3.281 3.277.969-.969-3.309-3.312 3.844-4.121 6.148 6.886h1.082v-.855l-7.207-8.07-4.84 5.187L6.169 6.57l-5.48 5.965v.871ZM.688 16.844h20.625v1.375H.688Zm0 0'/%3E%3C/svg%3E\")}.maplibregl-ctrl button.maplibregl-ctrl-terrain-enabled .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='22' fill='%2333b5e5' viewBox='0 0 22 22'%3E%3Cpath d='m1.754 13.406 4.453-4.851 3.09 3.09 3.281 3.277.969-.969-3.309-3.312 3.844-4.121 6.148 6.886h1.082v-.855l-7.207-8.07-4.84 5.187L6.169 6.57l-5.48 5.965v.871ZM.688 16.844h20.625v1.375H.688Zm0 0'/%3E%3C/svg%3E\")}.maplibregl-ctrl button.maplibregl-ctrl-geolocate .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%23333' viewBox='0 0 20 20'%3E%3Cpath d='M10 4C9 4 9 5 9 5v.1A5 5 0 0 0 5.1 9H5s-1 0-1 1 1 1 1 1h.1A5 5 0 0 0 9 14.9v.1s0 1 1 1 1-1 1-1v-.1a5 5 0 0 0 3.9-3.9h.1s1 0 1-1-1-1-1-1h-.1A5 5 0 0 0 11 5.1V5s0-1-1-1m0 2.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 1 1 0-7'/%3E%3Ccircle cx='10' cy='10' r='2'/%3E%3C/svg%3E\")}.maplibregl-ctrl button.maplibregl-ctrl-geolocate:disabled .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%23aaa' viewBox='0 0 20 20'%3E%3Cpath d='M10 4C9 4 9 5 9 5v.1A5 5 0 0 0 5.1 9H5s-1 0-1 1 1 1 1 1h.1A5 5 0 0 0 9 14.9v.1s0 1 1 1 1-1 1-1v-.1a5 5 0 0 0 3.9-3.9h.1s1 0 1-1-1-1-1-1h-.1A5 5 0 0 0 11 5.1V5s0-1-1-1m0 2.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 1 1 0-7'/%3E%3Ccircle cx='10' cy='10' r='2'/%3E%3Cpath fill='red' d='m14 5 1 1-9 9-1-1z'/%3E%3C/svg%3E\")}.maplibregl-ctrl button.maplibregl-ctrl-geolocate.maplibregl-ctrl-geolocate-active .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%2333b5e5' viewBox='0 0 20 20'%3E%3Cpath d='M10 4C9 4 9 5 9 5v.1A5 5 0 0 0 5.1 9H5s-1 0-1 1 1 1 1 1h.1A5 5 0 0 0 9 14.9v.1s0 1 1 1 1-1 1-1v-.1a5 5 0 0 0 3.9-3.9h.1s1 0 1-1-1-1-1-1h-.1A5 5 0 0 0 11 5.1V5s0-1-1-1m0 2.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 1 1 0-7'/%3E%3Ccircle cx='10' cy='10' r='2'/%3E%3C/svg%3E\")}.maplibregl-ctrl button.maplibregl-ctrl-geolocate.maplibregl-ctrl-geolocate-active-error .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%23e58978' viewBox='0 0 20 20'%3E%3Cpath d='M10 4C9 4 9 5 9 5v.1A5 5 0 0 0 5.1 9H5s-1 0-1 1 1 1 1 1h.1A5 5 0 0 0 9 14.9v.1s0 1 1 1 1-1 1-1v-.1a5 5 0 0 0 3.9-3.9h.1s1 0 1-1-1-1-1-1h-.1A5 5 0 0 0 11 5.1V5s0-1-1-1m0 2.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 1 1 0-7'/%3E%3Ccircle cx='10' cy='10' r='2'/%3E%3C/svg%3E\")}.maplibregl-ctrl button.maplibregl-ctrl-geolocate.maplibregl-ctrl-geolocate-background .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%2333b5e5' viewBox='0 0 20 20'%3E%3Cpath d='M10 4C9 4 9 5 9 5v.1A5 5 0 0 0 5.1 9H5s-1 0-1 1 1 1 1 1h.1A5 5 0 0 0 9 14.9v.1s0 1 1 1 1-1 1-1v-.1a5 5 0 0 0 3.9-3.9h.1s1 0 1-1-1-1-1-1h-.1A5 5 0 0 0 11 5.1V5s0-1-1-1m0 2.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 1 1 0-7'/%3E%3C/svg%3E\")}.maplibregl-ctrl button.maplibregl-ctrl-geolocate.maplibregl-ctrl-geolocate-background-error .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%23e54e33' viewBox='0 0 20 20'%3E%3Cpath d='M10 4C9 4 9 5 9 5v.1A5 5 0 0 0 5.1 9H5s-1 0-1 1 1 1 1 1h.1A5 5 0 0 0 9 14.9v.1s0 1 1 1 1-1 1-1v-.1a5 5 0 0 0 3.9-3.9h.1s1 0 1-1-1-1-1-1h-.1A5 5 0 0 0 11 5.1V5s0-1-1-1m0 2.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 1 1 0-7'/%3E%3C/svg%3E\")}.maplibregl-ctrl button.maplibregl-ctrl-geolocate.maplibregl-ctrl-geolocate-waiting .maplibregl-ctrl-icon{animation:maplibregl-spin 2s linear infinite}@media (forced-colors:active){.maplibregl-ctrl button.maplibregl-ctrl-geolocate .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%23fff' viewBox='0 0 20 20'%3E%3Cpath d='M10 4C9 4 9 5 9 5v.1A5 5 0 0 0 5.1 9H5s-1 0-1 1 1 1 1 1h.1A5 5 0 0 0 9 14.9v.1s0 1 1 1 1-1 1-1v-.1a5 5 0 0 0 3.9-3.9h.1s1 0 1-1-1-1-1-1h-.1A5 5 0 0 0 11 5.1V5s0-1-1-1m0 2.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 1 1 0-7'/%3E%3Ccircle cx='10' cy='10' r='2'/%3E%3C/svg%3E\")}.maplibregl-ctrl button.maplibregl-ctrl-geolocate:disabled .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%23999' viewBox='0 0 20 20'%3E%3Cpath d='M10 4C9 4 9 5 9 5v.1A5 5 0 0 0 5.1 9H5s-1 0-1 1 1 1 1 1h.1A5 5 0 0 0 9 14.9v.1s0 1 1 1 1-1 1-1v-.1a5 5 0 0 0 3.9-3.9h.1s1 0 1-1-1-1-1-1h-.1A5 5 0 0 0 11 5.1V5s0-1-1-1m0 2.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 1 1 0-7'/%3E%3Ccircle cx='10' cy='10' r='2'/%3E%3Cpath fill='red' d='m14 5 1 1-9 9-1-1z'/%3E%3C/svg%3E\")}.maplibregl-ctrl button.maplibregl-ctrl-geolocate.maplibregl-ctrl-geolocate-active .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%2333b5e5' viewBox='0 0 20 20'%3E%3Cpath d='M10 4C9 4 9 5 9 5v.1A5 5 0 0 0 5.1 9H5s-1 0-1 1 1 1 1 1h.1A5 5 0 0 0 9 14.9v.1s0 1 1 1 1-1 1-1v-.1a5 5 0 0 0 3.9-3.9h.1s1 0 1-1-1-1-1-1h-.1A5 5 0 0 0 11 5.1V5s0-1-1-1m0 2.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 1 1 0-7'/%3E%3Ccircle cx='10' cy='10' r='2'/%3E%3C/svg%3E\")}.maplibregl-ctrl button.maplibregl-ctrl-geolocate.maplibregl-ctrl-geolocate-active-error .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%23e58978' viewBox='0 0 20 20'%3E%3Cpath d='M10 4C9 4 9 5 9 5v.1A5 5 0 0 0 5.1 9H5s-1 0-1 1 1 1 1 1h.1A5 5 0 0 0 9 14.9v.1s0 1 1 1 1-1 1-1v-.1a5 5 0 0 0 3.9-3.9h.1s1 0 1-1-1-1-1-1h-.1A5 5 0 0 0 11 5.1V5s0-1-1-1m0 2.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 1 1 0-7'/%3E%3Ccircle cx='10' cy='10' r='2'/%3E%3C/svg%3E\")}.maplibregl-ctrl button.maplibregl-ctrl-geolocate.maplibregl-ctrl-geolocate-background .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%2333b5e5' viewBox='0 0 20 20'%3E%3Cpath d='M10 4C9 4 9 5 9 5v.1A5 5 0 0 0 5.1 9H5s-1 0-1 1 1 1 1 1h.1A5 5 0 0 0 9 14.9v.1s0 1 1 1 1-1 1-1v-.1a5 5 0 0 0 3.9-3.9h.1s1 0 1-1-1-1-1-1h-.1A5 5 0 0 0 11 5.1V5s0-1-1-1m0 2.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 1 1 0-7'/%3E%3C/svg%3E\")}.maplibregl-ctrl button.maplibregl-ctrl-geolocate.maplibregl-ctrl-geolocate-background-error .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%23e54e33' viewBox='0 0 20 20'%3E%3Cpath d='M10 4C9 4 9 5 9 5v.1A5 5 0 0 0 5.1 9H5s-1 0-1 1 1 1 1 1h.1A5 5 0 0 0 9 14.9v.1s0 1 1 1 1-1 1-1v-.1a5 5 0 0 0 3.9-3.9h.1s1 0 1-1-1-1-1-1h-.1A5 5 0 0 0 11 5.1V5s0-1-1-1m0 2.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 1 1 0-7'/%3E%3C/svg%3E\")}}@media (forced-colors:active) and (prefers-color-scheme:light){.maplibregl-ctrl button.maplibregl-ctrl-geolocate .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' viewBox='0 0 20 20'%3E%3Cpath d='M10 4C9 4 9 5 9 5v.1A5 5 0 0 0 5.1 9H5s-1 0-1 1 1 1 1 1h.1A5 5 0 0 0 9 14.9v.1s0 1 1 1 1-1 1-1v-.1a5 5 0 0 0 3.9-3.9h.1s1 0 1-1-1-1-1-1h-.1A5 5 0 0 0 11 5.1V5s0-1-1-1m0 2.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 1 1 0-7'/%3E%3Ccircle cx='10' cy='10' r='2'/%3E%3C/svg%3E\")}.maplibregl-ctrl button.maplibregl-ctrl-geolocate:disabled .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%23666' viewBox='0 0 20 20'%3E%3Cpath d='M10 4C9 4 9 5 9 5v.1A5 5 0 0 0 5.1 9H5s-1 0-1 1 1 1 1 1h.1A5 5 0 0 0 9 14.9v.1s0 1 1 1 1-1 1-1v-.1a5 5 0 0 0 3.9-3.9h.1s1 0 1-1-1-1-1-1h-.1A5 5 0 0 0 11 5.1V5s0-1-1-1m0 2.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 1 1 0-7'/%3E%3Ccircle cx='10' cy='10' r='2'/%3E%3Cpath fill='red' d='m14 5 1 1-9 9-1-1z'/%3E%3C/svg%3E\")}}@keyframes maplibregl-spin{0%{transform:rotate(0deg)}to{transform:rotate(1turn)}}a.maplibregl-ctrl-logo{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='88' height='23' fill='none'%3E%3Cpath fill='%23000' fill-opacity='.4' fill-rule='evenodd' d='M17.408 16.796h-1.827l2.501-12.095h.198l3.324 6.533.988 2.19.988-2.19 3.258-6.533h.181l2.6 12.095h-1.81l-1.218-5.644-.362-1.71-.658 1.71-2.929 5.644h-.098l-2.914-5.644-.757-1.71-.345 1.71zm1.958-3.42-.726 3.663a1.255 1.255 0 0 1-1.232 1.011h-1.827a1.255 1.255 0 0 1-1.229-1.509l2.501-12.095a1.255 1.255 0 0 1 1.23-1.001h.197a1.25 1.25 0 0 1 1.12.685l3.19 6.273 3.125-6.263a1.25 1.25 0 0 1 1.123-.695h.181a1.255 1.255 0 0 1 1.227.991l1.443 6.71a5 5 0 0 1 .314-.787l.009-.016a4.6 4.6 0 0 1 1.777-1.887c.782-.46 1.668-.667 2.611-.667a4.6 4.6 0 0 1 1.7.32l.306.134c.21-.16.474-.256.759-.256h1.694a1.255 1.255 0 0 1 1.212.925 1.255 1.255 0 0 1 1.212-.925h1.711c.284 0 .545.094.755.252.613-.3 1.312-.45 2.075-.45 1.356 0 2.557.445 3.482 1.4q.47.48.763 1.064V4.701a1.255 1.255 0 0 1 1.255-1.255h1.86A1.255 1.255 0 0 1 54.44 4.7v9.194h2.217c.19 0 .37.043.532.118v-4.77c0-.356.147-.678.385-.906a2.42 2.42 0 0 1-.682-1.71c0-.665.267-1.253.735-1.7a2.45 2.45 0 0 1 1.722-.674 2.43 2.43 0 0 1 1.705.675q.318.302.504.683V4.7a1.255 1.255 0 0 1 1.255-1.255h1.744A1.255 1.255 0 0 1 65.812 4.7v3.335a4.8 4.8 0 0 1 1.526-.246c.938 0 1.817.214 2.59.69a4.47 4.47 0 0 1 1.67 1.743v-.98a1.255 1.255 0 0 1 1.256-1.256h1.777c.233 0 .451.064.639.174a3.4 3.4 0 0 1 1.567-.372c.346 0 .861.02 1.285.232a1.25 1.25 0 0 1 .689 1.004 4.7 4.7 0 0 1 .853-.588c.795-.44 1.675-.647 2.61-.647 1.385 0 2.65.39 3.525 1.396.836.938 1.168 2.173 1.168 3.528q-.001.515-.056 1.051a1.255 1.255 0 0 1-.947 1.09l.408.952a1.255 1.255 0 0 1-.477 1.552c-.418.268-.92.463-1.458.612-.613.171-1.304.244-2.049.244-1.06 0-2.043-.207-2.886-.698l-.015-.008c-.798-.48-1.419-1.135-1.818-1.963l-.004-.008a5.8 5.8 0 0 1-.548-2.512q0-.429.053-.843a1.3 1.3 0 0 1-.333-.086l-.166-.004c-.223 0-.426.062-.643.228-.03.024-.142.139-.142.59v3.883a1.255 1.255 0 0 1-1.256 1.256h-1.777a1.255 1.255 0 0 1-1.256-1.256V15.69l-.032.057a4.8 4.8 0 0 1-1.86 1.833 5.04 5.04 0 0 1-2.484.634 4.5 4.5 0 0 1-1.935-.424 1.25 1.25 0 0 1-.764.258h-1.71a1.255 1.255 0 0 1-1.256-1.255V7.687a2.4 2.4 0 0 1-.428.625c.253.23.412.561.412.93v7.553a1.255 1.255 0 0 1-1.256 1.255h-1.843a1.25 1.25 0 0 1-.894-.373c-.228.23-.544.373-.894.373H51.32a1.255 1.255 0 0 1-1.256-1.255v-1.251l-.061.117a4.7 4.7 0 0 1-1.782 1.884 4.77 4.77 0 0 1-2.485.67 5.6 5.6 0 0 1-1.485-.188l.009 2.764a1.255 1.255 0 0 1-1.255 1.259h-1.729a1.255 1.255 0 0 1-1.255-1.255v-3.537a1.255 1.255 0 0 1-1.167.793h-1.679a1.25 1.25 0 0 1-.77-.263 4.5 4.5 0 0 1-1.945.429c-.885 0-1.724-.21-2.495-.632l-.017-.01a5 5 0 0 1-1.081-.836 1.255 1.255 0 0 1-1.254 1.312h-1.81a1.255 1.255 0 0 1-1.228-.99l-.782-3.625-2.044 3.939a1.25 1.25 0 0 1-1.115.676h-.098a1.25 1.25 0 0 1-1.116-.68l-2.061-3.994zM35.92 16.63l.207-.114.223-.15q.493-.356.735-.785l.061-.118.033 1.332h1.678V9.242h-1.694l-.033 1.267q-.133-.329-.526-.658l-.032-.028a3.2 3.2 0 0 0-.668-.428l-.27-.12a3.3 3.3 0 0 0-1.235-.23q-1.136-.001-1.974.493a3.36 3.36 0 0 0-1.3 1.382q-.445.89-.444 2.074 0 1.2.51 2.107a3.8 3.8 0 0 0 1.382 1.381 3.9 3.9 0 0 0 1.893.477q.795 0 1.455-.33zm-2.789-5.38q-.576.675-.575 1.762 0 1.102.559 1.794.576.675 1.645.675a2.25 2.25 0 0 0 .934-.19 2.2 2.2 0 0 0 .468-.29l.178-.161a2.2 2.2 0 0 0 .397-.561q.244-.5.244-1.15v-.115q0-.708-.296-1.267l-.043-.077a2.2 2.2 0 0 0-.633-.709l-.13-.086-.047-.028a2.1 2.1 0 0 0-1.073-.285q-1.052 0-1.629.692zm2.316 2.706c.163-.17.28-.407.28-.83v-.114c0-.292-.06-.508-.15-.68a.96.96 0 0 0-.353-.389.85.85 0 0 0-.464-.127c-.4 0-.56.114-.664.239l-.01.012c-.148.174-.275.45-.275.945 0 .506.122.801.27.99.097.11.266.224.68.224.303 0 .504-.09.687-.269zm7.545 1.705a2.6 2.6 0 0 0 .331.423q.319.33.755.548l.173.074q.65.255 1.49.255 1.02 0 1.844-.493a3.45 3.45 0 0 0 1.316-1.4q.493-.904.493-2.089 0-1.909-.988-2.913-.988-1.02-2.584-1.02-.898 0-1.575.347a3 3 0 0 0-.415.262l-.199.166a3.4 3.4 0 0 0-.64.82V9.242h-1.712v11.553h1.729l-.017-5.134zm.53-1.138q.206.29.48.5l.155.11.053.034q.51.296 1.119.297 1.07 0 1.645-.675.577-.69.576-1.762 0-1.119-.576-1.777-.558-.675-1.645-.675-.435 0-.835.16a2 2 0 0 0-.284.136 2 2 0 0 0-.363.254 2.2 2.2 0 0 0-.46.569l-.082.162a2.6 2.6 0 0 0-.213 1.072v.115q0 .707.296 1.267l.135.211zm.964-.818a1.1 1.1 0 0 0 .367.385.94.94 0 0 0 .476.118c.423 0 .59-.117.687-.23.159-.194.28-.478.28-.95 0-.53-.133-.8-.266-.952l-.021-.025c-.078-.094-.231-.221-.68-.221a1 1 0 0 0-.503.135l-.012.007a.86.86 0 0 0-.335.343c-.073.133-.132.324-.132.614v.115a1.4 1.4 0 0 0 .14.66zm15.7-6.222q.347-.346.346-.856a1.05 1.05 0 0 0-.345-.79 1.18 1.18 0 0 0-.84-.329q-.51 0-.855.33a1.05 1.05 0 0 0-.346.79q0 .51.346.855.345.346.856.346.51 0 .839-.346zm4.337 9.314.033-1.332q.191.403.59.747l.098.081a4 4 0 0 0 .316.224l.223.122a3.2 3.2 0 0 0 1.44.322 3.8 3.8 0 0 0 1.875-.477 3.5 3.5 0 0 0 1.382-1.366q.527-.89.526-2.09 0-1.184-.444-2.073a3.24 3.24 0 0 0-1.283-1.399q-.823-.51-1.942-.51a3.5 3.5 0 0 0-1.527.344l-.086.043-.165.09a3 3 0 0 0-.33.214q-.432.315-.656.707a2 2 0 0 0-.099.198l.082-1.283V4.701h-1.744v12.095zm.473-2.509a2.5 2.5 0 0 0 .566.7q.117.098.245.18l.144.08a2.1 2.1 0 0 0 .975.232q1.07 0 1.645-.675.576-.69.576-1.778 0-1.102-.576-1.777-.56-.691-1.645-.692a2.2 2.2 0 0 0-1.015.235q-.22.113-.415.282l-.15.142a2.1 2.1 0 0 0-.42.594q-.223.479-.223 1.1v.115q0 .705.293 1.26zm2.616-.293c.157-.191.28-.479.28-.967 0-.51-.13-.79-.276-.961l-.021-.026c-.082-.1-.232-.225-.67-.225a.87.87 0 0 0-.681.279l-.012.011c-.154.155-.274.38-.274.807v.115c0 .285.057.499.144.669a1.1 1.1 0 0 0 .367.405c.137.082.28.123.455.123.423 0 .59-.118.686-.23zm8.266-3.013q.345-.13.724-.14l.069-.002q.493 0 .642.099l.247-1.794q-.196-.099-.717-.099a2.3 2.3 0 0 0-.545.063 2 2 0 0 0-.411.148 2.2 2.2 0 0 0-.4.249 2.5 2.5 0 0 0-.485.499 2.7 2.7 0 0 0-.32.581l-.05.137v-1.48h-1.778v7.553h1.777v-3.884q0-.546.159-.943a1.5 1.5 0 0 1 .466-.636 2.5 2.5 0 0 1 .399-.253 2 2 0 0 1 .224-.099zm9.784 2.656.05-.922q0-1.743-.856-2.698-.838-.97-2.584-.97-1.119-.001-2.007.493a3.46 3.46 0 0 0-1.4 1.382q-.493.906-.493 2.106 0 1.07.428 1.975.428.89 1.332 1.432.906.526 2.255.526.973 0 1.668-.185l.044-.012.135-.04q.613-.184.984-.421l-.542-1.267q-.3.162-.642.274l-.297.087q-.51.131-1.3.131-.954 0-1.497-.444a1.6 1.6 0 0 1-.192-.193q-.366-.44-.512-1.234l-.004-.021zm-5.427-1.256-.003.022h3.752v-.138q-.011-.727-.288-1.118a1 1 0 0 0-.156-.176q-.46-.428-1.316-.428-.986 0-1.494.604-.379.45-.494 1.234zm-27.053 2.77V4.7h-1.86v12.095h5.333V15.15zm7.103-5.908v7.553h-1.843V9.242h1.843z'/%3E%3Cpath fill='%23fff' d='m19.63 11.151-.757-1.71-.345 1.71-1.12 5.644h-1.827L18.083 4.7h.197l3.325 6.533.988 2.19.988-2.19L26.839 4.7h.181l2.6 12.095h-1.81l-1.218-5.644-.362-1.71-.658 1.71-2.93 5.644h-.098l-2.913-5.644zm14.836 5.81q-1.02 0-1.893-.478a3.8 3.8 0 0 1-1.381-1.382q-.51-.906-.51-2.106 0-1.185.444-2.074a3.36 3.36 0 0 1 1.3-1.382q.839-.494 1.974-.494a3.3 3.3 0 0 1 1.234.231 3.3 3.3 0 0 1 .97.575q.396.33.527.659l.033-1.267h1.694v7.553H37.18l-.033-1.332q-.279.593-1.02 1.053a3.17 3.17 0 0 1-1.662.444zm.296-1.482q.938 0 1.58-.642.642-.66.642-1.711v-.115q0-.708-.296-1.267a2.2 2.2 0 0 0-.807-.872 2.1 2.1 0 0 0-1.119-.313q-1.053 0-1.629.692-.575.675-.575 1.76 0 1.103.559 1.795.577.675 1.645.675zm6.521-6.237h1.711v1.4q.906-1.597 2.83-1.597 1.596 0 2.584 1.02.988 1.005.988 2.914 0 1.185-.493 2.09a3.46 3.46 0 0 1-1.316 1.399 3.5 3.5 0 0 1-1.844.493q-.954 0-1.662-.329a2.67 2.67 0 0 1-1.086-.97l.017 5.134h-1.728zm4.048 6.22q1.07 0 1.645-.674.577-.69.576-1.762 0-1.119-.576-1.777-.558-.675-1.645-.675-.592 0-1.12.296-.51.28-.822.823-.296.527-.296 1.234v.115q0 .708.296 1.267.313.543.823.855.51.296 1.119.297z'/%3E%3Cpath fill='%23e1e3e9' d='M51.325 4.7h1.86v10.45h3.473v1.646h-5.333zm7.12 4.542h1.843v7.553h-1.843zm.905-1.415a1.16 1.16 0 0 1-.856-.346 1.17 1.17 0 0 1-.346-.856 1.05 1.05 0 0 1 .346-.79q.346-.329.856-.329.494 0 .839.33a1.05 1.05 0 0 1 .345.79 1.16 1.16 0 0 1-.345.855q-.33.346-.84.346zm7.875 9.133a3.17 3.17 0 0 1-1.662-.444q-.723-.46-1.004-1.053l-.033 1.332h-1.71V4.701h1.743v4.657l-.082 1.283q.279-.658 1.086-1.119a3.5 3.5 0 0 1 1.778-.477q1.119 0 1.942.51a3.24 3.24 0 0 1 1.283 1.4q.445.888.444 2.072 0 1.201-.526 2.09a3.5 3.5 0 0 1-1.382 1.366 3.8 3.8 0 0 1-1.876.477zm-.296-1.481q1.069 0 1.645-.675.577-.69.577-1.778 0-1.102-.577-1.776-.56-.691-1.645-.692a2.12 2.12 0 0 0-1.58.659q-.642.641-.642 1.694v.115q0 .71.296 1.267a2.4 2.4 0 0 0 .807.872 2.1 2.1 0 0 0 1.119.313zm5.927-6.237h1.777v1.481q.263-.757.856-1.217a2.14 2.14 0 0 1 1.349-.46q.527 0 .724.098l-.247 1.794q-.149-.099-.642-.099-.774 0-1.416.494-.626.493-.626 1.58v3.883h-1.777V9.242zm9.534 7.718q-1.35 0-2.255-.526-.904-.543-1.332-1.432a4.6 4.6 0 0 1-.428-1.975q0-1.2.493-2.106a3.46 3.46 0 0 1 1.4-1.382q.889-.495 2.007-.494 1.744 0 2.584.97.855.956.856 2.7 0 .444-.05.92h-5.43q.18 1.005.708 1.45.542.443 1.497.443.79 0 1.3-.131a4 4 0 0 0 .938-.362l.542 1.267q-.411.263-1.119.46-.708.198-1.711.197zm1.596-4.558q.016-1.02-.444-1.432-.46-.428-1.316-.428-1.728 0-1.991 1.86z'/%3E%3Cpath d='M5.074 15.948a.484.657 0 0 0-.486.659v1.84a.484.657 0 0 0 .486.659h4.101a.484.657 0 0 0 .486-.659v-1.84a.484.657 0 0 0-.486-.659zm3.56 1.16H5.617v.838h3.017z' style='fill:%23fff;fill-rule:evenodd;stroke-width:1.03600001'/%3E%3Cg style='stroke-width:1.12603545'%3E%3Cpath d='M-9.408-1.416c-3.833-.025-7.056 2.912-7.08 6.615-.02 3.08 1.653 4.832 3.107 6.268.903.892 1.721 1.74 2.32 2.902l-.525-.004c-.543-.003-.992.304-1.24.639a1.87 1.87 0 0 0-.362 1.121l-.011 1.877c-.003.402.104.787.347 1.125.244.338.688.653 1.23.656l4.142.028c.542.003.99-.306 1.238-.641a1.87 1.87 0 0 0 .363-1.121l.012-1.875a1.87 1.87 0 0 0-.348-1.127c-.243-.338-.688-.653-1.23-.656l-.518-.004c.597-1.145 1.425-1.983 2.348-2.87 1.473-1.414 3.18-3.149 3.2-6.226-.016-3.59-2.923-6.684-6.993-6.707m-.006 1.1v.002c3.274.02 5.92 2.532 5.9 5.6-.017 2.706-1.39 4.026-2.863 5.44-1.034.994-2.118 2.033-2.814 3.633-.018.041-.052.055-.075.065q-.013.004-.02.01a.34.34 0 0 1-.226.084.34.34 0 0 1-.224-.086l-.092-.077c-.699-1.615-1.768-2.669-2.781-3.67-1.454-1.435-2.797-2.762-2.78-5.478.02-3.067 2.7-5.545 5.975-5.523m-.02 2.826c-1.62-.01-2.944 1.315-2.955 2.96-.01 1.646 1.295 2.988 2.916 2.999h.002c1.621.01 2.943-1.316 2.953-2.961.011-1.646-1.294-2.988-2.916-2.998m-.005 1.1c1.017.006 1.829.83 1.822 1.89s-.83 1.874-1.848 1.867c-1.018-.006-1.829-.83-1.822-1.89s.83-1.874 1.848-1.868m-2.155 11.857 4.14.025c.271.002.49.305.487.676l-.013 1.875c-.003.37-.224.67-.495.668l-4.14-.025c-.27-.002-.487-.306-.485-.676l.012-1.875c.003-.37.224-.67.494-.668' style='color:%23000;font-style:normal;font-variant:normal;font-weight:400;font-stretch:normal;font-size:medium;line-height:normal;font-family:sans-serif;font-variant-ligatures:normal;font-variant-position:normal;font-variant-caps:normal;font-variant-numeric:normal;font-variant-alternates:normal;font-feature-settings:normal;text-indent:0;text-align:start;text-decoration:none;text-decoration-line:none;text-decoration-style:solid;text-decoration-color:%23000;letter-spacing:normal;word-spacing:normal;text-transform:none;writing-mode:lr-tb;direction:ltr;text-orientation:mixed;dominant-baseline:auto;baseline-shift:baseline;text-anchor:start;white-space:normal;shape-padding:0;clip-rule:evenodd;display:inline;overflow:visible;visibility:visible;opacity:1;isolation:auto;mix-blend-mode:normal;color-interpolation:sRGB;color-interpolation-filters:linearRGB;solid-color:%23000;solid-opacity:1;vector-effect:none;fill:%23000;fill-opacity:.4;fill-rule:evenodd;stroke:none;stroke-width:2.47727823;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-dasharray:none;stroke-dashoffset:0;stroke-opacity:1;color-rendering:auto;image-rendering:auto;shape-rendering:auto;text-rendering:auto' transform='translate(15.553 2.85)scale(.88807)'/%3E%3Cpath d='M-9.415-.316C-12.69-.338-15.37 2.14-15.39 5.207c-.017 2.716 1.326 4.041 2.78 5.477 1.013 1 2.081 2.055 2.78 3.67l.092.076a.34.34 0 0 0 .225.086.34.34 0 0 0 .227-.083l.019-.01c.022-.009.057-.024.074-.064.697-1.6 1.78-2.64 2.814-3.634 1.473-1.414 2.847-2.733 2.864-5.44.02-3.067-2.627-5.58-5.901-5.601m-.057 8.784c1.621.011 2.944-1.315 2.955-2.96.01-1.646-1.295-2.988-2.916-2.999-1.622-.01-2.945 1.315-2.955 2.96s1.295 2.989 2.916 3' style='clip-rule:evenodd;fill:%23e1e3e9;fill-opacity:1;fill-rule:evenodd;stroke:none;stroke-width:2.47727823;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:.4' transform='translate(15.553 2.85)scale(.88807)'/%3E%3Cpath d='M-11.594 15.465c-.27-.002-.492.297-.494.668l-.012 1.876c-.003.371.214.673.485.675l4.14.027c.271.002.492-.298.495-.668l.012-1.877c.003-.37-.215-.672-.485-.674z' style='clip-rule:evenodd;fill:%23fff;fill-opacity:1;fill-rule:evenodd;stroke:none;stroke-width:2.47727823;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:.4' transform='translate(15.553 2.85)scale(.88807)'/%3E%3C/g%3E%3C/svg%3E\");background-repeat:no-repeat;cursor:pointer;display:block;height:23px;margin:0 0 -4px -4px;overflow:hidden;width:88px}a.maplibregl-ctrl-logo.maplibregl-compact{width:14px}@media (forced-colors:active){a.maplibregl-ctrl-logo{background-color:transparent;background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='88' height='23' fill='none'%3E%3Cpath fill='%23000' fill-opacity='.4' fill-rule='evenodd' d='M17.408 16.796h-1.827l2.501-12.095h.198l3.324 6.533.988 2.19.988-2.19 3.258-6.533h.181l2.6 12.095h-1.81l-1.218-5.644-.362-1.71-.658 1.71-2.929 5.644h-.098l-2.914-5.644-.757-1.71-.345 1.71zm1.958-3.42-.726 3.663a1.255 1.255 0 0 1-1.232 1.011h-1.827a1.255 1.255 0 0 1-1.229-1.509l2.501-12.095a1.255 1.255 0 0 1 1.23-1.001h.197a1.25 1.25 0 0 1 1.12.685l3.19 6.273 3.125-6.263a1.25 1.25 0 0 1 1.123-.695h.181a1.255 1.255 0 0 1 1.227.991l1.443 6.71a5 5 0 0 1 .314-.787l.009-.016a4.6 4.6 0 0 1 1.777-1.887c.782-.46 1.668-.667 2.611-.667a4.6 4.6 0 0 1 1.7.32l.306.134c.21-.16.474-.256.759-.256h1.694a1.255 1.255 0 0 1 1.212.925 1.255 1.255 0 0 1 1.212-.925h1.711c.284 0 .545.094.755.252.613-.3 1.312-.45 2.075-.45 1.356 0 2.557.445 3.482 1.4q.47.48.763 1.064V4.701a1.255 1.255 0 0 1 1.255-1.255h1.86A1.255 1.255 0 0 1 54.44 4.7v9.194h2.217c.19 0 .37.043.532.118v-4.77c0-.356.147-.678.385-.906a2.42 2.42 0 0 1-.682-1.71c0-.665.267-1.253.735-1.7a2.45 2.45 0 0 1 1.722-.674 2.43 2.43 0 0 1 1.705.675q.318.302.504.683V4.7a1.255 1.255 0 0 1 1.255-1.255h1.744A1.255 1.255 0 0 1 65.812 4.7v3.335a4.8 4.8 0 0 1 1.526-.246c.938 0 1.817.214 2.59.69a4.47 4.47 0 0 1 1.67 1.743v-.98a1.255 1.255 0 0 1 1.256-1.256h1.777c.233 0 .451.064.639.174a3.4 3.4 0 0 1 1.567-.372c.346 0 .861.02 1.285.232a1.25 1.25 0 0 1 .689 1.004 4.7 4.7 0 0 1 .853-.588c.795-.44 1.675-.647 2.61-.647 1.385 0 2.65.39 3.525 1.396.836.938 1.168 2.173 1.168 3.528q-.001.515-.056 1.051a1.255 1.255 0 0 1-.947 1.09l.408.952a1.255 1.255 0 0 1-.477 1.552c-.418.268-.92.463-1.458.612-.613.171-1.304.244-2.049.244-1.06 0-2.043-.207-2.886-.698l-.015-.008c-.798-.48-1.419-1.135-1.818-1.963l-.004-.008a5.8 5.8 0 0 1-.548-2.512q0-.429.053-.843a1.3 1.3 0 0 1-.333-.086l-.166-.004c-.223 0-.426.062-.643.228-.03.024-.142.139-.142.59v3.883a1.255 1.255 0 0 1-1.256 1.256h-1.777a1.255 1.255 0 0 1-1.256-1.256V15.69l-.032.057a4.8 4.8 0 0 1-1.86 1.833 5.04 5.04 0 0 1-2.484.634 4.5 4.5 0 0 1-1.935-.424 1.25 1.25 0 0 1-.764.258h-1.71a1.255 1.255 0 0 1-1.256-1.255V7.687a2.4 2.4 0 0 1-.428.625c.253.23.412.561.412.93v7.553a1.255 1.255 0 0 1-1.256 1.255h-1.843a1.25 1.25 0 0 1-.894-.373c-.228.23-.544.373-.894.373H51.32a1.255 1.255 0 0 1-1.256-1.255v-1.251l-.061.117a4.7 4.7 0 0 1-1.782 1.884 4.77 4.77 0 0 1-2.485.67 5.6 5.6 0 0 1-1.485-.188l.009 2.764a1.255 1.255 0 0 1-1.255 1.259h-1.729a1.255 1.255 0 0 1-1.255-1.255v-3.537a1.255 1.255 0 0 1-1.167.793h-1.679a1.25 1.25 0 0 1-.77-.263 4.5 4.5 0 0 1-1.945.429c-.885 0-1.724-.21-2.495-.632l-.017-.01a5 5 0 0 1-1.081-.836 1.255 1.255 0 0 1-1.254 1.312h-1.81a1.255 1.255 0 0 1-1.228-.99l-.782-3.625-2.044 3.939a1.25 1.25 0 0 1-1.115.676h-.098a1.25 1.25 0 0 1-1.116-.68l-2.061-3.994zM35.92 16.63l.207-.114.223-.15q.493-.356.735-.785l.061-.118.033 1.332h1.678V9.242h-1.694l-.033 1.267q-.133-.329-.526-.658l-.032-.028a3.2 3.2 0 0 0-.668-.428l-.27-.12a3.3 3.3 0 0 0-1.235-.23q-1.136-.001-1.974.493a3.36 3.36 0 0 0-1.3 1.382q-.445.89-.444 2.074 0 1.2.51 2.107a3.8 3.8 0 0 0 1.382 1.381 3.9 3.9 0 0 0 1.893.477q.795 0 1.455-.33zm-2.789-5.38q-.576.675-.575 1.762 0 1.102.559 1.794.576.675 1.645.675a2.25 2.25 0 0 0 .934-.19 2.2 2.2 0 0 0 .468-.29l.178-.161a2.2 2.2 0 0 0 .397-.561q.244-.5.244-1.15v-.115q0-.708-.296-1.267l-.043-.077a2.2 2.2 0 0 0-.633-.709l-.13-.086-.047-.028a2.1 2.1 0 0 0-1.073-.285q-1.052 0-1.629.692zm2.316 2.706c.163-.17.28-.407.28-.83v-.114c0-.292-.06-.508-.15-.68a.96.96 0 0 0-.353-.389.85.85 0 0 0-.464-.127c-.4 0-.56.114-.664.239l-.01.012c-.148.174-.275.45-.275.945 0 .506.122.801.27.99.097.11.266.224.68.224.303 0 .504-.09.687-.269zm7.545 1.705a2.6 2.6 0 0 0 .331.423q.319.33.755.548l.173.074q.65.255 1.49.255 1.02 0 1.844-.493a3.45 3.45 0 0 0 1.316-1.4q.493-.904.493-2.089 0-1.909-.988-2.913-.988-1.02-2.584-1.02-.898 0-1.575.347a3 3 0 0 0-.415.262l-.199.166a3.4 3.4 0 0 0-.64.82V9.242h-1.712v11.553h1.729l-.017-5.134zm.53-1.138q.206.29.48.5l.155.11.053.034q.51.296 1.119.297 1.07 0 1.645-.675.577-.69.576-1.762 0-1.119-.576-1.777-.558-.675-1.645-.675-.435 0-.835.16a2 2 0 0 0-.284.136 2 2 0 0 0-.363.254 2.2 2.2 0 0 0-.46.569l-.082.162a2.6 2.6 0 0 0-.213 1.072v.115q0 .707.296 1.267l.135.211zm.964-.818a1.1 1.1 0 0 0 .367.385.94.94 0 0 0 .476.118c.423 0 .59-.117.687-.23.159-.194.28-.478.28-.95 0-.53-.133-.8-.266-.952l-.021-.025c-.078-.094-.231-.221-.68-.221a1 1 0 0 0-.503.135l-.012.007a.86.86 0 0 0-.335.343c-.073.133-.132.324-.132.614v.115a1.4 1.4 0 0 0 .14.66zm15.7-6.222q.347-.346.346-.856a1.05 1.05 0 0 0-.345-.79 1.18 1.18 0 0 0-.84-.329q-.51 0-.855.33a1.05 1.05 0 0 0-.346.79q0 .51.346.855.345.346.856.346.51 0 .839-.346zm4.337 9.314.033-1.332q.191.403.59.747l.098.081a4 4 0 0 0 .316.224l.223.122a3.2 3.2 0 0 0 1.44.322 3.8 3.8 0 0 0 1.875-.477 3.5 3.5 0 0 0 1.382-1.366q.527-.89.526-2.09 0-1.184-.444-2.073a3.24 3.24 0 0 0-1.283-1.399q-.823-.51-1.942-.51a3.5 3.5 0 0 0-1.527.344l-.086.043-.165.09a3 3 0 0 0-.33.214q-.432.315-.656.707a2 2 0 0 0-.099.198l.082-1.283V4.701h-1.744v12.095zm.473-2.509a2.5 2.5 0 0 0 .566.7q.117.098.245.18l.144.08a2.1 2.1 0 0 0 .975.232q1.07 0 1.645-.675.576-.69.576-1.778 0-1.102-.576-1.777-.56-.691-1.645-.692a2.2 2.2 0 0 0-1.015.235q-.22.113-.415.282l-.15.142a2.1 2.1 0 0 0-.42.594q-.223.479-.223 1.1v.115q0 .705.293 1.26zm2.616-.293c.157-.191.28-.479.28-.967 0-.51-.13-.79-.276-.961l-.021-.026c-.082-.1-.232-.225-.67-.225a.87.87 0 0 0-.681.279l-.012.011c-.154.155-.274.38-.274.807v.115c0 .285.057.499.144.669a1.1 1.1 0 0 0 .367.405c.137.082.28.123.455.123.423 0 .59-.118.686-.23zm8.266-3.013q.345-.13.724-.14l.069-.002q.493 0 .642.099l.247-1.794q-.196-.099-.717-.099a2.3 2.3 0 0 0-.545.063 2 2 0 0 0-.411.148 2.2 2.2 0 0 0-.4.249 2.5 2.5 0 0 0-.485.499 2.7 2.7 0 0 0-.32.581l-.05.137v-1.48h-1.778v7.553h1.777v-3.884q0-.546.159-.943a1.5 1.5 0 0 1 .466-.636 2.5 2.5 0 0 1 .399-.253 2 2 0 0 1 .224-.099zm9.784 2.656.05-.922q0-1.743-.856-2.698-.838-.97-2.584-.97-1.119-.001-2.007.493a3.46 3.46 0 0 0-1.4 1.382q-.493.906-.493 2.106 0 1.07.428 1.975.428.89 1.332 1.432.906.526 2.255.526.973 0 1.668-.185l.044-.012.135-.04q.613-.184.984-.421l-.542-1.267q-.3.162-.642.274l-.297.087q-.51.131-1.3.131-.954 0-1.497-.444a1.6 1.6 0 0 1-.192-.193q-.366-.44-.512-1.234l-.004-.021zm-5.427-1.256-.003.022h3.752v-.138q-.011-.727-.288-1.118a1 1 0 0 0-.156-.176q-.46-.428-1.316-.428-.986 0-1.494.604-.379.45-.494 1.234zm-27.053 2.77V4.7h-1.86v12.095h5.333V15.15zm7.103-5.908v7.553h-1.843V9.242h1.843z'/%3E%3Cpath fill='%23fff' d='m19.63 11.151-.757-1.71-.345 1.71-1.12 5.644h-1.827L18.083 4.7h.197l3.325 6.533.988 2.19.988-2.19L26.839 4.7h.181l2.6 12.095h-1.81l-1.218-5.644-.362-1.71-.658 1.71-2.93 5.644h-.098l-2.913-5.644zm14.836 5.81q-1.02 0-1.893-.478a3.8 3.8 0 0 1-1.381-1.382q-.51-.906-.51-2.106 0-1.185.444-2.074a3.36 3.36 0 0 1 1.3-1.382q.839-.494 1.974-.494a3.3 3.3 0 0 1 1.234.231 3.3 3.3 0 0 1 .97.575q.396.33.527.659l.033-1.267h1.694v7.553H37.18l-.033-1.332q-.279.593-1.02 1.053a3.17 3.17 0 0 1-1.662.444zm.296-1.482q.938 0 1.58-.642.642-.66.642-1.711v-.115q0-.708-.296-1.267a2.2 2.2 0 0 0-.807-.872 2.1 2.1 0 0 0-1.119-.313q-1.053 0-1.629.692-.575.675-.575 1.76 0 1.103.559 1.795.577.675 1.645.675zm6.521-6.237h1.711v1.4q.906-1.597 2.83-1.597 1.596 0 2.584 1.02.988 1.005.988 2.914 0 1.185-.493 2.09a3.46 3.46 0 0 1-1.316 1.399 3.5 3.5 0 0 1-1.844.493q-.954 0-1.662-.329a2.67 2.67 0 0 1-1.086-.97l.017 5.134h-1.728zm4.048 6.22q1.07 0 1.645-.674.577-.69.576-1.762 0-1.119-.576-1.777-.558-.675-1.645-.675-.592 0-1.12.296-.51.28-.822.823-.296.527-.296 1.234v.115q0 .708.296 1.267.313.543.823.855.51.296 1.119.297z'/%3E%3Cpath fill='%23e1e3e9' d='M51.325 4.7h1.86v10.45h3.473v1.646h-5.333zm7.12 4.542h1.843v7.553h-1.843zm.905-1.415a1.16 1.16 0 0 1-.856-.346 1.17 1.17 0 0 1-.346-.856 1.05 1.05 0 0 1 .346-.79q.346-.329.856-.329.494 0 .839.33a1.05 1.05 0 0 1 .345.79 1.16 1.16 0 0 1-.345.855q-.33.346-.84.346zm7.875 9.133a3.17 3.17 0 0 1-1.662-.444q-.723-.46-1.004-1.053l-.033 1.332h-1.71V4.701h1.743v4.657l-.082 1.283q.279-.658 1.086-1.119a3.5 3.5 0 0 1 1.778-.477q1.119 0 1.942.51a3.24 3.24 0 0 1 1.283 1.4q.445.888.444 2.072 0 1.201-.526 2.09a3.5 3.5 0 0 1-1.382 1.366 3.8 3.8 0 0 1-1.876.477zm-.296-1.481q1.069 0 1.645-.675.577-.69.577-1.778 0-1.102-.577-1.776-.56-.691-1.645-.692a2.12 2.12 0 0 0-1.58.659q-.642.641-.642 1.694v.115q0 .71.296 1.267a2.4 2.4 0 0 0 .807.872 2.1 2.1 0 0 0 1.119.313zm5.927-6.237h1.777v1.481q.263-.757.856-1.217a2.14 2.14 0 0 1 1.349-.46q.527 0 .724.098l-.247 1.794q-.149-.099-.642-.099-.774 0-1.416.494-.626.493-.626 1.58v3.883h-1.777V9.242zm9.534 7.718q-1.35 0-2.255-.526-.904-.543-1.332-1.432a4.6 4.6 0 0 1-.428-1.975q0-1.2.493-2.106a3.46 3.46 0 0 1 1.4-1.382q.889-.495 2.007-.494 1.744 0 2.584.97.855.956.856 2.7 0 .444-.05.92h-5.43q.18 1.005.708 1.45.542.443 1.497.443.79 0 1.3-.131a4 4 0 0 0 .938-.362l.542 1.267q-.411.263-1.119.46-.708.198-1.711.197zm1.596-4.558q.016-1.02-.444-1.432-.46-.428-1.316-.428-1.728 0-1.991 1.86z'/%3E%3Cpath d='M5.074 15.948a.484.657 0 0 0-.486.659v1.84a.484.657 0 0 0 .486.659h4.101a.484.657 0 0 0 .486-.659v-1.84a.484.657 0 0 0-.486-.659zm3.56 1.16H5.617v.838h3.017z' style='fill:%23fff;fill-rule:evenodd;stroke-width:1.03600001'/%3E%3Cg style='stroke-width:1.12603545'%3E%3Cpath d='M-9.408-1.416c-3.833-.025-7.056 2.912-7.08 6.615-.02 3.08 1.653 4.832 3.107 6.268.903.892 1.721 1.74 2.32 2.902l-.525-.004c-.543-.003-.992.304-1.24.639a1.87 1.87 0 0 0-.362 1.121l-.011 1.877c-.003.402.104.787.347 1.125.244.338.688.653 1.23.656l4.142.028c.542.003.99-.306 1.238-.641a1.87 1.87 0 0 0 .363-1.121l.012-1.875a1.87 1.87 0 0 0-.348-1.127c-.243-.338-.688-.653-1.23-.656l-.518-.004c.597-1.145 1.425-1.983 2.348-2.87 1.473-1.414 3.18-3.149 3.2-6.226-.016-3.59-2.923-6.684-6.993-6.707m-.006 1.1v.002c3.274.02 5.92 2.532 5.9 5.6-.017 2.706-1.39 4.026-2.863 5.44-1.034.994-2.118 2.033-2.814 3.633-.018.041-.052.055-.075.065q-.013.004-.02.01a.34.34 0 0 1-.226.084.34.34 0 0 1-.224-.086l-.092-.077c-.699-1.615-1.768-2.669-2.781-3.67-1.454-1.435-2.797-2.762-2.78-5.478.02-3.067 2.7-5.545 5.975-5.523m-.02 2.826c-1.62-.01-2.944 1.315-2.955 2.96-.01 1.646 1.295 2.988 2.916 2.999h.002c1.621.01 2.943-1.316 2.953-2.961.011-1.646-1.294-2.988-2.916-2.998m-.005 1.1c1.017.006 1.829.83 1.822 1.89s-.83 1.874-1.848 1.867c-1.018-.006-1.829-.83-1.822-1.89s.83-1.874 1.848-1.868m-2.155 11.857 4.14.025c.271.002.49.305.487.676l-.013 1.875c-.003.37-.224.67-.495.668l-4.14-.025c-.27-.002-.487-.306-.485-.676l.012-1.875c.003-.37.224-.67.494-.668' style='color:%23000;font-style:normal;font-variant:normal;font-weight:400;font-stretch:normal;font-size:medium;line-height:normal;font-family:sans-serif;font-variant-ligatures:normal;font-variant-position:normal;font-variant-caps:normal;font-variant-numeric:normal;font-variant-alternates:normal;font-feature-settings:normal;text-indent:0;text-align:start;text-decoration:none;text-decoration-line:none;text-decoration-style:solid;text-decoration-color:%23000;letter-spacing:normal;word-spacing:normal;text-transform:none;writing-mode:lr-tb;direction:ltr;text-orientation:mixed;dominant-baseline:auto;baseline-shift:baseline;text-anchor:start;white-space:normal;shape-padding:0;clip-rule:evenodd;display:inline;overflow:visible;visibility:visible;opacity:1;isolation:auto;mix-blend-mode:normal;color-interpolation:sRGB;color-interpolation-filters:linearRGB;solid-color:%23000;solid-opacity:1;vector-effect:none;fill:%23000;fill-opacity:.4;fill-rule:evenodd;stroke:none;stroke-width:2.47727823;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-dasharray:none;stroke-dashoffset:0;stroke-opacity:1;color-rendering:auto;image-rendering:auto;shape-rendering:auto;text-rendering:auto' transform='translate(15.553 2.85)scale(.88807)'/%3E%3Cpath d='M-9.415-.316C-12.69-.338-15.37 2.14-15.39 5.207c-.017 2.716 1.326 4.041 2.78 5.477 1.013 1 2.081 2.055 2.78 3.67l.092.076a.34.34 0 0 0 .225.086.34.34 0 0 0 .227-.083l.019-.01c.022-.009.057-.024.074-.064.697-1.6 1.78-2.64 2.814-3.634 1.473-1.414 2.847-2.733 2.864-5.44.02-3.067-2.627-5.58-5.901-5.601m-.057 8.784c1.621.011 2.944-1.315 2.955-2.96.01-1.646-1.295-2.988-2.916-2.999-1.622-.01-2.945 1.315-2.955 2.96s1.295 2.989 2.916 3' style='clip-rule:evenodd;fill:%23e1e3e9;fill-opacity:1;fill-rule:evenodd;stroke:none;stroke-width:2.47727823;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:.4' transform='translate(15.553 2.85)scale(.88807)'/%3E%3Cpath d='M-11.594 15.465c-.27-.002-.492.297-.494.668l-.012 1.876c-.003.371.214.673.485.675l4.14.027c.271.002.492-.298.495-.668l.012-1.877c.003-.37-.215-.672-.485-.674z' style='clip-rule:evenodd;fill:%23fff;fill-opacity:1;fill-rule:evenodd;stroke:none;stroke-width:2.47727823;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:.4' transform='translate(15.553 2.85)scale(.88807)'/%3E%3C/g%3E%3C/svg%3E\")}}@media (forced-colors:active) and (prefers-color-scheme:light){a.maplibregl-ctrl-logo{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='88' height='23' fill='none'%3E%3Cpath fill='%23000' fill-opacity='.4' fill-rule='evenodd' d='M17.408 16.796h-1.827l2.501-12.095h.198l3.324 6.533.988 2.19.988-2.19 3.258-6.533h.181l2.6 12.095h-1.81l-1.218-5.644-.362-1.71-.658 1.71-2.929 5.644h-.098l-2.914-5.644-.757-1.71-.345 1.71zm1.958-3.42-.726 3.663a1.255 1.255 0 0 1-1.232 1.011h-1.827a1.255 1.255 0 0 1-1.229-1.509l2.501-12.095a1.255 1.255 0 0 1 1.23-1.001h.197a1.25 1.25 0 0 1 1.12.685l3.19 6.273 3.125-6.263a1.25 1.25 0 0 1 1.123-.695h.181a1.255 1.255 0 0 1 1.227.991l1.443 6.71a5 5 0 0 1 .314-.787l.009-.016a4.6 4.6 0 0 1 1.777-1.887c.782-.46 1.668-.667 2.611-.667a4.6 4.6 0 0 1 1.7.32l.306.134c.21-.16.474-.256.759-.256h1.694a1.255 1.255 0 0 1 1.212.925 1.255 1.255 0 0 1 1.212-.925h1.711c.284 0 .545.094.755.252.613-.3 1.312-.45 2.075-.45 1.356 0 2.557.445 3.482 1.4q.47.48.763 1.064V4.701a1.255 1.255 0 0 1 1.255-1.255h1.86A1.255 1.255 0 0 1 54.44 4.7v9.194h2.217c.19 0 .37.043.532.118v-4.77c0-.356.147-.678.385-.906a2.42 2.42 0 0 1-.682-1.71c0-.665.267-1.253.735-1.7a2.45 2.45 0 0 1 1.722-.674 2.43 2.43 0 0 1 1.705.675q.318.302.504.683V4.7a1.255 1.255 0 0 1 1.255-1.255h1.744A1.255 1.255 0 0 1 65.812 4.7v3.335a4.8 4.8 0 0 1 1.526-.246c.938 0 1.817.214 2.59.69a4.47 4.47 0 0 1 1.67 1.743v-.98a1.255 1.255 0 0 1 1.256-1.256h1.777c.233 0 .451.064.639.174a3.4 3.4 0 0 1 1.567-.372c.346 0 .861.02 1.285.232a1.25 1.25 0 0 1 .689 1.004 4.7 4.7 0 0 1 .853-.588c.795-.44 1.675-.647 2.61-.647 1.385 0 2.65.39 3.525 1.396.836.938 1.168 2.173 1.168 3.528q-.001.515-.056 1.051a1.255 1.255 0 0 1-.947 1.09l.408.952a1.255 1.255 0 0 1-.477 1.552c-.418.268-.92.463-1.458.612-.613.171-1.304.244-2.049.244-1.06 0-2.043-.207-2.886-.698l-.015-.008c-.798-.48-1.419-1.135-1.818-1.963l-.004-.008a5.8 5.8 0 0 1-.548-2.512q0-.429.053-.843a1.3 1.3 0 0 1-.333-.086l-.166-.004c-.223 0-.426.062-.643.228-.03.024-.142.139-.142.59v3.883a1.255 1.255 0 0 1-1.256 1.256h-1.777a1.255 1.255 0 0 1-1.256-1.256V15.69l-.032.057a4.8 4.8 0 0 1-1.86 1.833 5.04 5.04 0 0 1-2.484.634 4.5 4.5 0 0 1-1.935-.424 1.25 1.25 0 0 1-.764.258h-1.71a1.255 1.255 0 0 1-1.256-1.255V7.687a2.4 2.4 0 0 1-.428.625c.253.23.412.561.412.93v7.553a1.255 1.255 0 0 1-1.256 1.255h-1.843a1.25 1.25 0 0 1-.894-.373c-.228.23-.544.373-.894.373H51.32a1.255 1.255 0 0 1-1.256-1.255v-1.251l-.061.117a4.7 4.7 0 0 1-1.782 1.884 4.77 4.77 0 0 1-2.485.67 5.6 5.6 0 0 1-1.485-.188l.009 2.764a1.255 1.255 0 0 1-1.255 1.259h-1.729a1.255 1.255 0 0 1-1.255-1.255v-3.537a1.255 1.255 0 0 1-1.167.793h-1.679a1.25 1.25 0 0 1-.77-.263 4.5 4.5 0 0 1-1.945.429c-.885 0-1.724-.21-2.495-.632l-.017-.01a5 5 0 0 1-1.081-.836 1.255 1.255 0 0 1-1.254 1.312h-1.81a1.255 1.255 0 0 1-1.228-.99l-.782-3.625-2.044 3.939a1.25 1.25 0 0 1-1.115.676h-.098a1.25 1.25 0 0 1-1.116-.68l-2.061-3.994zM35.92 16.63l.207-.114.223-.15q.493-.356.735-.785l.061-.118.033 1.332h1.678V9.242h-1.694l-.033 1.267q-.133-.329-.526-.658l-.032-.028a3.2 3.2 0 0 0-.668-.428l-.27-.12a3.3 3.3 0 0 0-1.235-.23q-1.136-.001-1.974.493a3.36 3.36 0 0 0-1.3 1.382q-.445.89-.444 2.074 0 1.2.51 2.107a3.8 3.8 0 0 0 1.382 1.381 3.9 3.9 0 0 0 1.893.477q.795 0 1.455-.33zm-2.789-5.38q-.576.675-.575 1.762 0 1.102.559 1.794.576.675 1.645.675a2.25 2.25 0 0 0 .934-.19 2.2 2.2 0 0 0 .468-.29l.178-.161a2.2 2.2 0 0 0 .397-.561q.244-.5.244-1.15v-.115q0-.708-.296-1.267l-.043-.077a2.2 2.2 0 0 0-.633-.709l-.13-.086-.047-.028a2.1 2.1 0 0 0-1.073-.285q-1.052 0-1.629.692zm2.316 2.706c.163-.17.28-.407.28-.83v-.114c0-.292-.06-.508-.15-.68a.96.96 0 0 0-.353-.389.85.85 0 0 0-.464-.127c-.4 0-.56.114-.664.239l-.01.012c-.148.174-.275.45-.275.945 0 .506.122.801.27.99.097.11.266.224.68.224.303 0 .504-.09.687-.269zm7.545 1.705a2.6 2.6 0 0 0 .331.423q.319.33.755.548l.173.074q.65.255 1.49.255 1.02 0 1.844-.493a3.45 3.45 0 0 0 1.316-1.4q.493-.904.493-2.089 0-1.909-.988-2.913-.988-1.02-2.584-1.02-.898 0-1.575.347a3 3 0 0 0-.415.262l-.199.166a3.4 3.4 0 0 0-.64.82V9.242h-1.712v11.553h1.729l-.017-5.134zm.53-1.138q.206.29.48.5l.155.11.053.034q.51.296 1.119.297 1.07 0 1.645-.675.577-.69.576-1.762 0-1.119-.576-1.777-.558-.675-1.645-.675-.435 0-.835.16a2 2 0 0 0-.284.136 2 2 0 0 0-.363.254 2.2 2.2 0 0 0-.46.569l-.082.162a2.6 2.6 0 0 0-.213 1.072v.115q0 .707.296 1.267l.135.211zm.964-.818a1.1 1.1 0 0 0 .367.385.94.94 0 0 0 .476.118c.423 0 .59-.117.687-.23.159-.194.28-.478.28-.95 0-.53-.133-.8-.266-.952l-.021-.025c-.078-.094-.231-.221-.68-.221a1 1 0 0 0-.503.135l-.012.007a.86.86 0 0 0-.335.343c-.073.133-.132.324-.132.614v.115a1.4 1.4 0 0 0 .14.66zm15.7-6.222q.347-.346.346-.856a1.05 1.05 0 0 0-.345-.79 1.18 1.18 0 0 0-.84-.329q-.51 0-.855.33a1.05 1.05 0 0 0-.346.79q0 .51.346.855.345.346.856.346.51 0 .839-.346zm4.337 9.314.033-1.332q.191.403.59.747l.098.081a4 4 0 0 0 .316.224l.223.122a3.2 3.2 0 0 0 1.44.322 3.8 3.8 0 0 0 1.875-.477 3.5 3.5 0 0 0 1.382-1.366q.527-.89.526-2.09 0-1.184-.444-2.073a3.24 3.24 0 0 0-1.283-1.399q-.823-.51-1.942-.51a3.5 3.5 0 0 0-1.527.344l-.086.043-.165.09a3 3 0 0 0-.33.214q-.432.315-.656.707a2 2 0 0 0-.099.198l.082-1.283V4.701h-1.744v12.095zm.473-2.509a2.5 2.5 0 0 0 .566.7q.117.098.245.18l.144.08a2.1 2.1 0 0 0 .975.232q1.07 0 1.645-.675.576-.69.576-1.778 0-1.102-.576-1.777-.56-.691-1.645-.692a2.2 2.2 0 0 0-1.015.235q-.22.113-.415.282l-.15.142a2.1 2.1 0 0 0-.42.594q-.223.479-.223 1.1v.115q0 .705.293 1.26zm2.616-.293c.157-.191.28-.479.28-.967 0-.51-.13-.79-.276-.961l-.021-.026c-.082-.1-.232-.225-.67-.225a.87.87 0 0 0-.681.279l-.012.011c-.154.155-.274.38-.274.807v.115c0 .285.057.499.144.669a1.1 1.1 0 0 0 .367.405c.137.082.28.123.455.123.423 0 .59-.118.686-.23zm8.266-3.013q.345-.13.724-.14l.069-.002q.493 0 .642.099l.247-1.794q-.196-.099-.717-.099a2.3 2.3 0 0 0-.545.063 2 2 0 0 0-.411.148 2.2 2.2 0 0 0-.4.249 2.5 2.5 0 0 0-.485.499 2.7 2.7 0 0 0-.32.581l-.05.137v-1.48h-1.778v7.553h1.777v-3.884q0-.546.159-.943a1.5 1.5 0 0 1 .466-.636 2.5 2.5 0 0 1 .399-.253 2 2 0 0 1 .224-.099zm9.784 2.656.05-.922q0-1.743-.856-2.698-.838-.97-2.584-.97-1.119-.001-2.007.493a3.46 3.46 0 0 0-1.4 1.382q-.493.906-.493 2.106 0 1.07.428 1.975.428.89 1.332 1.432.906.526 2.255.526.973 0 1.668-.185l.044-.012.135-.04q.613-.184.984-.421l-.542-1.267q-.3.162-.642.274l-.297.087q-.51.131-1.3.131-.954 0-1.497-.444a1.6 1.6 0 0 1-.192-.193q-.366-.44-.512-1.234l-.004-.021zm-5.427-1.256-.003.022h3.752v-.138q-.011-.727-.288-1.118a1 1 0 0 0-.156-.176q-.46-.428-1.316-.428-.986 0-1.494.604-.379.45-.494 1.234zm-27.053 2.77V4.7h-1.86v12.095h5.333V15.15zm7.103-5.908v7.553h-1.843V9.242h1.843z'/%3E%3Cpath fill='%23fff' d='m19.63 11.151-.757-1.71-.345 1.71-1.12 5.644h-1.827L18.083 4.7h.197l3.325 6.533.988 2.19.988-2.19L26.839 4.7h.181l2.6 12.095h-1.81l-1.218-5.644-.362-1.71-.658 1.71-2.93 5.644h-.098l-2.913-5.644zm14.836 5.81q-1.02 0-1.893-.478a3.8 3.8 0 0 1-1.381-1.382q-.51-.906-.51-2.106 0-1.185.444-2.074a3.36 3.36 0 0 1 1.3-1.382q.839-.494 1.974-.494a3.3 3.3 0 0 1 1.234.231 3.3 3.3 0 0 1 .97.575q.396.33.527.659l.033-1.267h1.694v7.553H37.18l-.033-1.332q-.279.593-1.02 1.053a3.17 3.17 0 0 1-1.662.444zm.296-1.482q.938 0 1.58-.642.642-.66.642-1.711v-.115q0-.708-.296-1.267a2.2 2.2 0 0 0-.807-.872 2.1 2.1 0 0 0-1.119-.313q-1.053 0-1.629.692-.575.675-.575 1.76 0 1.103.559 1.795.577.675 1.645.675zm6.521-6.237h1.711v1.4q.906-1.597 2.83-1.597 1.596 0 2.584 1.02.988 1.005.988 2.914 0 1.185-.493 2.09a3.46 3.46 0 0 1-1.316 1.399 3.5 3.5 0 0 1-1.844.493q-.954 0-1.662-.329a2.67 2.67 0 0 1-1.086-.97l.017 5.134h-1.728zm4.048 6.22q1.07 0 1.645-.674.577-.69.576-1.762 0-1.119-.576-1.777-.558-.675-1.645-.675-.592 0-1.12.296-.51.28-.822.823-.296.527-.296 1.234v.115q0 .708.296 1.267.313.543.823.855.51.296 1.119.297z'/%3E%3Cpath fill='%23e1e3e9' d='M51.325 4.7h1.86v10.45h3.473v1.646h-5.333zm7.12 4.542h1.843v7.553h-1.843zm.905-1.415a1.16 1.16 0 0 1-.856-.346 1.17 1.17 0 0 1-.346-.856 1.05 1.05 0 0 1 .346-.79q.346-.329.856-.329.494 0 .839.33a1.05 1.05 0 0 1 .345.79 1.16 1.16 0 0 1-.345.855q-.33.346-.84.346zm7.875 9.133a3.17 3.17 0 0 1-1.662-.444q-.723-.46-1.004-1.053l-.033 1.332h-1.71V4.701h1.743v4.657l-.082 1.283q.279-.658 1.086-1.119a3.5 3.5 0 0 1 1.778-.477q1.119 0 1.942.51a3.24 3.24 0 0 1 1.283 1.4q.445.888.444 2.072 0 1.201-.526 2.09a3.5 3.5 0 0 1-1.382 1.366 3.8 3.8 0 0 1-1.876.477zm-.296-1.481q1.069 0 1.645-.675.577-.69.577-1.778 0-1.102-.577-1.776-.56-.691-1.645-.692a2.12 2.12 0 0 0-1.58.659q-.642.641-.642 1.694v.115q0 .71.296 1.267a2.4 2.4 0 0 0 .807.872 2.1 2.1 0 0 0 1.119.313zm5.927-6.237h1.777v1.481q.263-.757.856-1.217a2.14 2.14 0 0 1 1.349-.46q.527 0 .724.098l-.247 1.794q-.149-.099-.642-.099-.774 0-1.416.494-.626.493-.626 1.58v3.883h-1.777V9.242zm9.534 7.718q-1.35 0-2.255-.526-.904-.543-1.332-1.432a4.6 4.6 0 0 1-.428-1.975q0-1.2.493-2.106a3.46 3.46 0 0 1 1.4-1.382q.889-.495 2.007-.494 1.744 0 2.584.97.855.956.856 2.7 0 .444-.05.92h-5.43q.18 1.005.708 1.45.542.443 1.497.443.79 0 1.3-.131a4 4 0 0 0 .938-.362l.542 1.267q-.411.263-1.119.46-.708.198-1.711.197zm1.596-4.558q.016-1.02-.444-1.432-.46-.428-1.316-.428-1.728 0-1.991 1.86z'/%3E%3Cpath d='M5.074 15.948a.484.657 0 0 0-.486.659v1.84a.484.657 0 0 0 .486.659h4.101a.484.657 0 0 0 .486-.659v-1.84a.484.657 0 0 0-.486-.659zm3.56 1.16H5.617v.838h3.017z' style='fill:%23fff;fill-rule:evenodd;stroke-width:1.03600001'/%3E%3Cg style='stroke-width:1.12603545'%3E%3Cpath d='M-9.408-1.416c-3.833-.025-7.056 2.912-7.08 6.615-.02 3.08 1.653 4.832 3.107 6.268.903.892 1.721 1.74 2.32 2.902l-.525-.004c-.543-.003-.992.304-1.24.639a1.87 1.87 0 0 0-.362 1.121l-.011 1.877c-.003.402.104.787.347 1.125.244.338.688.653 1.23.656l4.142.028c.542.003.99-.306 1.238-.641a1.87 1.87 0 0 0 .363-1.121l.012-1.875a1.87 1.87 0 0 0-.348-1.127c-.243-.338-.688-.653-1.23-.656l-.518-.004c.597-1.145 1.425-1.983 2.348-2.87 1.473-1.414 3.18-3.149 3.2-6.226-.016-3.59-2.923-6.684-6.993-6.707m-.006 1.1v.002c3.274.02 5.92 2.532 5.9 5.6-.017 2.706-1.39 4.026-2.863 5.44-1.034.994-2.118 2.033-2.814 3.633-.018.041-.052.055-.075.065q-.013.004-.02.01a.34.34 0 0 1-.226.084.34.34 0 0 1-.224-.086l-.092-.077c-.699-1.615-1.768-2.669-2.781-3.67-1.454-1.435-2.797-2.762-2.78-5.478.02-3.067 2.7-5.545 5.975-5.523m-.02 2.826c-1.62-.01-2.944 1.315-2.955 2.96-.01 1.646 1.295 2.988 2.916 2.999h.002c1.621.01 2.943-1.316 2.953-2.961.011-1.646-1.294-2.988-2.916-2.998m-.005 1.1c1.017.006 1.829.83 1.822 1.89s-.83 1.874-1.848 1.867c-1.018-.006-1.829-.83-1.822-1.89s.83-1.874 1.848-1.868m-2.155 11.857 4.14.025c.271.002.49.305.487.676l-.013 1.875c-.003.37-.224.67-.495.668l-4.14-.025c-.27-.002-.487-.306-.485-.676l.012-1.875c.003-.37.224-.67.494-.668' style='color:%23000;font-style:normal;font-variant:normal;font-weight:400;font-stretch:normal;font-size:medium;line-height:normal;font-family:sans-serif;font-variant-ligatures:normal;font-variant-position:normal;font-variant-caps:normal;font-variant-numeric:normal;font-variant-alternates:normal;font-feature-settings:normal;text-indent:0;text-align:start;text-decoration:none;text-decoration-line:none;text-decoration-style:solid;text-decoration-color:%23000;letter-spacing:normal;word-spacing:normal;text-transform:none;writing-mode:lr-tb;direction:ltr;text-orientation:mixed;dominant-baseline:auto;baseline-shift:baseline;text-anchor:start;white-space:normal;shape-padding:0;clip-rule:evenodd;display:inline;overflow:visible;visibility:visible;opacity:1;isolation:auto;mix-blend-mode:normal;color-interpolation:sRGB;color-interpolation-filters:linearRGB;solid-color:%23000;solid-opacity:1;vector-effect:none;fill:%23000;fill-opacity:.4;fill-rule:evenodd;stroke:none;stroke-width:2.47727823;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-dasharray:none;stroke-dashoffset:0;stroke-opacity:1;color-rendering:auto;image-rendering:auto;shape-rendering:auto;text-rendering:auto' transform='translate(15.553 2.85)scale(.88807)'/%3E%3Cpath d='M-9.415-.316C-12.69-.338-15.37 2.14-15.39 5.207c-.017 2.716 1.326 4.041 2.78 5.477 1.013 1 2.081 2.055 2.78 3.67l.092.076a.34.34 0 0 0 .225.086.34.34 0 0 0 .227-.083l.019-.01c.022-.009.057-.024.074-.064.697-1.6 1.78-2.64 2.814-3.634 1.473-1.414 2.847-2.733 2.864-5.44.02-3.067-2.627-5.58-5.901-5.601m-.057 8.784c1.621.011 2.944-1.315 2.955-2.96.01-1.646-1.295-2.988-2.916-2.999-1.622-.01-2.945 1.315-2.955 2.96s1.295 2.989 2.916 3' style='clip-rule:evenodd;fill:%23e1e3e9;fill-opacity:1;fill-rule:evenodd;stroke:none;stroke-width:2.47727823;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:.4' transform='translate(15.553 2.85)scale(.88807)'/%3E%3Cpath d='M-11.594 15.465c-.27-.002-.492.297-.494.668l-.012 1.876c-.003.371.214.673.485.675l4.14.027c.271.002.492-.298.495-.668l.012-1.877c.003-.37-.215-.672-.485-.674z' style='clip-rule:evenodd;fill:%23fff;fill-opacity:1;fill-rule:evenodd;stroke:none;stroke-width:2.47727823;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:.4' transform='translate(15.553 2.85)scale(.88807)'/%3E%3C/g%3E%3C/svg%3E\")}}.maplibregl-ctrl.maplibregl-ctrl-attrib{background-color:hsla(0,0%,100%,.5);margin:0;padding:0 5px}@media screen{.maplibregl-ctrl-attrib.maplibregl-compact{background-color:#fff;border-radius:12px;box-sizing:content-box;color:#000;margin:10px;min-height:20px;padding:2px 24px 2px 0;position:relative}.maplibregl-ctrl-attrib.maplibregl-compact-show{padding:2px 28px 2px 8px;visibility:visible}.maplibregl-ctrl-bottom-left>.maplibregl-ctrl-attrib.maplibregl-compact-show,.maplibregl-ctrl-top-left>.maplibregl-ctrl-attrib.maplibregl-compact-show{border-radius:12px;padding:2px 8px 2px 28px}.maplibregl-ctrl-attrib.maplibregl-compact .maplibregl-ctrl-attrib-inner{display:none}.maplibregl-ctrl-attrib-button{background-color:hsla(0,0%,100%,.5);background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' fill-rule='evenodd' viewBox='0 0 20 20'%3E%3Cpath d='M4 10a6 6 0 1 0 12 0 6 6 0 1 0-12 0m5-3a1 1 0 1 0 2 0 1 1 0 1 0-2 0m0 3a1 1 0 1 1 2 0v3a1 1 0 1 1-2 0'/%3E%3C/svg%3E\");border:0;border-radius:12px;box-sizing:border-box;cursor:pointer;display:none;height:24px;outline:none;position:absolute;right:0;top:0;width:24px}.maplibregl-ctrl-attrib summary.maplibregl-ctrl-attrib-button{-webkit-appearance:none;-moz-appearance:none;appearance:none;list-style:none}.maplibregl-ctrl-attrib summary.maplibregl-ctrl-attrib-button::-webkit-details-marker{display:none}.maplibregl-ctrl-bottom-left .maplibregl-ctrl-attrib-button,.maplibregl-ctrl-top-left .maplibregl-ctrl-attrib-button{left:0}.maplibregl-ctrl-attrib.maplibregl-compact .maplibregl-ctrl-attrib-button,.maplibregl-ctrl-attrib.maplibregl-compact-show .maplibregl-ctrl-attrib-inner{display:block}.maplibregl-ctrl-attrib.maplibregl-compact-show .maplibregl-ctrl-attrib-button{background-color:rgb(0 0 0/5%)}.maplibregl-ctrl-bottom-right>.maplibregl-ctrl-attrib.maplibregl-compact:after{bottom:0;right:0}.maplibregl-ctrl-top-right>.maplibregl-ctrl-attrib.maplibregl-compact:after{right:0;top:0}.maplibregl-ctrl-top-left>.maplibregl-ctrl-attrib.maplibregl-compact:after{left:0;top:0}.maplibregl-ctrl-bottom-left>.maplibregl-ctrl-attrib.maplibregl-compact:after{bottom:0;left:0}}@media screen and (forced-colors:active){.maplibregl-ctrl-attrib.maplibregl-compact:after{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' fill='%23fff' fill-rule='evenodd' viewBox='0 0 20 20'%3E%3Cpath d='M4 10a6 6 0 1 0 12 0 6 6 0 1 0-12 0m5-3a1 1 0 1 0 2 0 1 1 0 1 0-2 0m0 3a1 1 0 1 1 2 0v3a1 1 0 1 1-2 0'/%3E%3C/svg%3E\")}}@media screen and (forced-colors:active) and (prefers-color-scheme:light){.maplibregl-ctrl-attrib.maplibregl-compact:after{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' fill-rule='evenodd' viewBox='0 0 20 20'%3E%3Cpath d='M4 10a6 6 0 1 0 12 0 6 6 0 1 0-12 0m5-3a1 1 0 1 0 2 0 1 1 0 1 0-2 0m0 3a1 1 0 1 1 2 0v3a1 1 0 1 1-2 0'/%3E%3C/svg%3E\")}}.maplibregl-ctrl-attrib a{color:rgba(0,0,0,.75);text-decoration:none}.maplibregl-ctrl-attrib a:hover{color:inherit;text-decoration:underline}.maplibregl-attrib-empty{display:none}.maplibregl-ctrl-scale{background-color:hsla(0,0%,100%,.75);border:2px solid #333;border-top:#333;box-sizing:border-box;color:#333;font-size:10px;padding:0 5px}.maplibregl-popup{display:flex;left:0;pointer-events:none;position:absolute;top:0;will-change:transform}.maplibregl-popup-anchor-top,.maplibregl-popup-anchor-top-left,.maplibregl-popup-anchor-top-right{flex-direction:column}.maplibregl-popup-anchor-bottom,.maplibregl-popup-anchor-bottom-left,.maplibregl-popup-anchor-bottom-right{flex-direction:column-reverse}.maplibregl-popup-anchor-left{flex-direction:row}.maplibregl-popup-anchor-right{flex-direction:row-reverse}.maplibregl-popup-tip{border:10px solid transparent;height:0;width:0;z-index:1}.maplibregl-popup-anchor-top .maplibregl-popup-tip{align-self:center;border-bottom-color:#fff;border-top:none}.maplibregl-popup-anchor-top-left .maplibregl-popup-tip{align-self:flex-start;border-bottom-color:#fff;border-left:none;border-top:none}.maplibregl-popup-anchor-top-right .maplibregl-popup-tip{align-self:flex-end;border-bottom-color:#fff;border-right:none;border-top:none}.maplibregl-popup-anchor-bottom .maplibregl-popup-tip{align-self:center;border-bottom:none;border-top-color:#fff}.maplibregl-popup-anchor-bottom-left .maplibregl-popup-tip{align-self:flex-start;border-bottom:none;border-left:none;border-top-color:#fff}.maplibregl-popup-anchor-bottom-right .maplibregl-popup-tip{align-self:flex-end;border-bottom:none;border-right:none;border-top-color:#fff}.maplibregl-popup-anchor-left .maplibregl-popup-tip{align-self:center;border-left:none;border-right-color:#fff}.maplibregl-popup-anchor-right .maplibregl-popup-tip{align-self:center;border-left-color:#fff;border-right:none}.maplibregl-popup-close-button{background-color:transparent;border:0;border-radius:0 3px 0 0;cursor:pointer;position:absolute;right:0;top:0}.maplibregl-popup-close-button:hover{background-color:rgb(0 0 0/5%)}.maplibregl-popup-content{background:#fff;border-radius:3px;box-shadow:0 1px 2px rgba(0,0,0,.1);padding:15px 10px;pointer-events:auto;position:relative}.maplibregl-popup-anchor-top-left .maplibregl-popup-content{border-top-left-radius:0}.maplibregl-popup-anchor-top-right .maplibregl-popup-content{border-top-right-radius:0}.maplibregl-popup-anchor-bottom-left .maplibregl-popup-content{border-bottom-left-radius:0}.maplibregl-popup-anchor-bottom-right .maplibregl-popup-content{border-bottom-right-radius:0}.maplibregl-popup-track-pointer{display:none}.maplibregl-popup-track-pointer *{pointer-events:none;-webkit-user-select:none;-moz-user-select:none;user-select:none}.maplibregl-map:hover .maplibregl-popup-track-pointer{display:flex}.maplibregl-map:active .maplibregl-popup-track-pointer{display:none}.maplibregl-marker{left:0;position:absolute;top:0;transition:opacity .2s;will-change:transform}.maplibregl-user-location-dot,.maplibregl-user-location-dot:before{background-color:#1da1f2;border-radius:50%;height:15px;width:15px}.maplibregl-user-location-dot:before{animation:maplibregl-user-location-dot-pulse 2s infinite;content:\"\";position:absolute}.maplibregl-user-location-dot:after{border:2px solid #fff;border-radius:50%;box-shadow:0 0 3px rgba(0,0,0,.35);box-sizing:border-box;content:\"\";height:19px;left:-2px;position:absolute;top:-2px;width:19px}@keyframes maplibregl-user-location-dot-pulse{0%{opacity:1;transform:scale(1)}70%{opacity:0;transform:scale(3)}to{opacity:0;transform:scale(1)}}.maplibregl-user-location-dot-stale{background-color:#aaa}.maplibregl-user-location-dot-stale:after{display:none}.maplibregl-user-location-accuracy-circle{background-color:#1da1f233;border-radius:100%;height:1px;width:1px}.maplibregl-crosshair,.maplibregl-crosshair .maplibregl-interactive,.maplibregl-crosshair .maplibregl-interactive:active{cursor:crosshair}.maplibregl-boxzoom{background:#fff;border:2px dotted #202020;height:0;left:0;opacity:.5;position:absolute;top:0;width:0}.maplibregl-cooperative-gesture-screen{align-items:center;background:rgba(0,0,0,.4);color:#fff;display:flex;font-size:1.4em;inset:0;justify-content:center;line-height:1.2;opacity:0;padding:1rem;pointer-events:none;position:absolute;transition:opacity 1s ease 1s;z-index:99999}.maplibregl-cooperative-gesture-screen.maplibregl-show{opacity:1;transition:opacity .05s}.maplibregl-cooperative-gesture-screen .maplibregl-mobile-message{display:none}@media (hover:none),(width <= 480px){.maplibregl-cooperative-gesture-screen .maplibregl-desktop-message{display:none}.maplibregl-cooperative-gesture-screen .maplibregl-mobile-message{display:block}}.maplibregl-pseudo-fullscreen{height:100%!important;left:0!important;position:fixed!important;top:0!important;width:100%!important;z-index:99999}\n#vbaMap [hidden]{display:none!important}\n#vbaMap .search{position:relative}\n#vbaMap .pinico{position:absolute;left:14px;top:16px;pointer-events:none}\n#vbaMap #q{width:100%;height:52px;padding:0 84px 0 44px;font:500 16px Inter,system-ui,sans-serif;color:#0B2B33;background:#fff;border:1.5px solid #7F9096;border-radius:12px}\n#vbaMap #q::placeholder{color:#5F6F75;font-weight:400}\n#vbaMap #q:focus{outline:3px solid #9FD3DE;border-color:#0E5A6B}\n#vbaMap .search.empty #q{animation:ring 1.8s ease-out infinite}\n#vbaMap #list{position:absolute;left:0;right:0;top:calc(100% + 6px);z-index:20;margin:0;padding:6px;list-style:none;max-height:300px;overflow:auto;background:#fff;border:1.5px solid #0E5A6B;border-radius:14px;box-shadow:0 12px 28px rgba(8,36,43,.18);animation:pop .25s both}\n#vbaMap #list li{display:flex;align-items:center;gap:10px;padding:11px 12px;border-radius:10px;cursor:pointer;font-size:15px;line-height:1.35}\n#vbaMap #list li[aria-selected=\"true\"],#vbaMap #list li:hover{background:#E8F3F5}\n#vbaMap #list li small{display:block;color:#4B5563;font-size:12px}\n#vbaMap #list li.msg{cursor:default;color:#4B5563}#vbaMap #list li.msg:hover{background:none}\n#vbaMap .mapframe{position:relative;margin-top:14px;border-radius:16px;overflow:hidden;border:1px solid #CBD8DC}\n#vbaMap #map{height:clamp(240px,40vh,340px);background:#E6EEEC;transition:height .3s}\n#vbaMap .mapframe.compact #map{height:170px}\n@media (max-width:899px){#vbaMap #map{height:clamp(190px,30vh,260px)}#vbaMap .mapframe.compact #map{height:150px}}\n#vbaMap .brk{position:absolute;z-index:3;width:20px;height:20px;border:3px solid #F59E0B;pointer-events:none}\n#vbaMap .tl{top:12px;left:12px;border-right:0;border-bottom:0;border-top-left-radius:8px}\n#vbaMap .tr{top:12px;right:12px;border-left:0;border-bottom:0;border-top-right-radius:8px}\n#vbaMap .bl{bottom:12px;left:12px;border-right:0;border-top:0;border-bottom-left-radius:8px}\n#vbaMap .br{bottom:12px;right:12px;border-left:0;border-top:0;border-bottom-right-radius:8px}\n#vbaMap .maplibregl-ctrl-top-right{top:50%;transform:translateY(-50%)}\n#vbaMap .maplibregl-ctrl-top-right .maplibregl-ctrl{margin:0 8px 0 0}\n#vbaMap .chip{position:absolute;z-index:4;left:42px;top:16px;max-width:calc(100% - 110px);display:flex;align-items:center;gap:8px;padding:6px 12px;background:#fff;border-radius:999px;font-size:13px;font-weight:600;box-shadow:0 2px 10px rgba(8,36,43,.22);white-space:nowrap;animation:pop .4s both}\n#vbaMap .chip span{overflow:hidden;text-overflow:ellipsis}\n#vbaMap .status{display:flex;align-items:center;gap:8px;position:absolute;z-index:4;left:50%;transform:translateX(-50%);bottom:16px;max-width:calc(100% - 100px);width:max-content;padding:8px 14px;background:rgba(8,36,43,.88);color:#fff;border-radius:999px;font-size:13px;line-height:1.4}\n#vbaMap .spin{width:16px;height:16px;flex:none;border:2.5px solid #BFD3D8;border-top-color:#0E5A6B;border-radius:50%;animation:spin .8s linear infinite}\n#vbaMap .status .spin{border-color:rgba(255,255,255,.35);border-top-color:#fff}\n@keyframes spin{to{transform:rotate(360deg)}}\n#vbaMap #qspin{position:absolute;right:62px;top:18px;display:none}\n#vbaMap .loc{position:absolute;right:6px;top:6px;width:40px;height:40px;display:flex;align-items:center;justify-content:center;color:#0E5A6B;background:#E8F3F5;border:0;border-radius:9px;cursor:pointer;transition:background .2s,transform .15s}\n#vbaMap .loc:hover{background:#D3E9EE}#vbaMap .loc:active{transform:scale(.94)}\n#vbaMap .loc.busy svg{animation:spin 1s linear infinite}\n#vbaMap .search.busy #qspin{display:block}\n#vbaMap .dot{width:20px;height:20px;border-radius:50%;background:#F59E0B;border:3px solid #fff;box-shadow:0 2px 8px rgba(8,36,43,.4);animation:ring 1.8s ease-out infinite}\n#vbaMap .mcard{margin-top:14px;display:flex;flex-wrap:wrap;gap:14px;align-items:center;border:1.5px solid #CBD8DC;border-radius:16px;background:#F7FAFB;padding:12px}\n#vbaMap .thumb{position:relative;flex:none;width:112px;height:78px;border-radius:12px;overflow:hidden;background:#E8F3F5;border:1.5px solid #CBD8DC}\n#vbaMap .thumb .ill{position:absolute;inset:0;width:100%;height:100%;transition:opacity .3s}\n#vbaMap .thumb img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transform:scale(1.08);transition:opacity .45s,transform .6s,filter .45s}\n#vbaMap .thumb img:not([src]){display:none}#vbaMap .thumb.has img{opacity:1;transform:none}#vbaMap .thumb.has .ill{opacity:0}\n#vbaMap .thumb::after{content:\"\";position:absolute;inset:0;background:linear-gradient(100deg,transparent 30%,rgba(255,255,255,.75) 50%,transparent 70%);transform:translateX(-100%);opacity:0}\n#vbaMap .thumb.loading::after{opacity:1;animation:shim 1.1s ease-in-out infinite}\n#vbaMap .thumb.loading .ill{opacity:.45}#vbaMap .thumb.loading img{opacity:.35;filter:blur(2px) grayscale(.4);transform:scale(1.04)}#vbaMap .thumb.has.loading .ill{opacity:0}\n@keyframes shim{to{transform:translateX(100%)}}\n#vbaMap .tspin{position:absolute;left:50%;top:50%;margin:-8px 0 0 -8px;z-index:2;display:none}\n#vbaMap .thumb.loading .tspin{display:block}\n#vbaMap .found.muted{color:#5F6F75;font-weight:500}\n#vbaMap .act{width:100%;display:flex;flex-direction:column;gap:14px;animation:stepIn .4s both}\n#vbaMap .types{width:100%;display:flex;flex-wrap:wrap;gap:8px}\n#vbaMap .tl2{width:100%;font-size:14px;font-weight:600}\n#vbaMap .types button{flex:1 1 auto;font:500 15px Inter,system-ui,sans-serif;color:#0B2B33;background:#fff;border:2px solid #CBD8DC;border-radius:12px;padding:10px 14px;cursor:pointer;transition:background .2s,border-color .2s,transform .15s}\n#vbaMap .types button:hover{transform:translateY(-2px)}\n#vbaMap .types button[aria-pressed=\"true\"]{border-color:#0E5A6B;background:#E8F3F5;font-weight:600}\n#vbaMap .info{flex:1 1 180px;min-width:0}\n#vbaMap .found{font-size:16px;font-weight:700;margin-bottom:4px}\n#vbaMap .hl{margin:0;font-size:12px;color:#4B5563;line-height:1.4}\n#vbaMap .btn{width:100%;animation:ring 1.8s ease-out infinite}\n#vbaMap .btn[disabled]{background:#DCE8E0;color:#14532D;cursor:default;animation:none}\n#vbaMap .note{margin:10px 0 0;font-size:11px;line-height:1.5;color:#5F6F75}\n#vbaMap .maplibregl-ctrl-attrib{font-size:11px}\n#vbaMap .maplibregl-cooperative-gesture-screen{z-index:6;background:rgba(8,36,43,.55);font:600 15px Inter,system-ui,sans-serif;text-align:center}\n#vbaMap .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}\n@media (prefers-reduced-motion:reduce){#vbaMap *{animation:none!important}}\n#vbaMap .mcard{border:0;background:none;padding:0;margin-top:16px}\n#vbaMap .mcard .thumb,#vbaMap .mcard .info,#vbaMap #confirm,#vbaMap .types,#vbaMap #gewHint{display:none!important}",html="<div class=\"search empty\">\n<svg class=\"pinico\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z\" fill=\"none\" stroke=\"#4B5563\" stroke-width=\"2\" stroke-linejoin=\"round\"></path><circle cx=\"12\" cy=\"9.5\" r=\"2.5\" fill=\"none\" stroke=\"#4B5563\" stroke-width=\"2\"></circle></svg>\n<label for=\"q\" class=\"sr\">Adresse des Geb\u00e4udes</label>\n<input id=\"q\" type=\"text\" role=\"combobox\" aria-expanded=\"false\" aria-controls=\"list\" aria-autocomplete=\"list\" autocomplete=\"off\" autocapitalize=\"off\" spellcheck=\"false\" placeholder=\"Stra\u00dfe, Hausnummer, Ort\">\n<span id=\"qspin\" class=\"spin\" aria-hidden=\"true\"></span>\n<button type=\"button\" id=\"locate\" class=\"loc\" aria-label=\"Meinen Standort verwenden\" title=\"Meinen Standort verwenden\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"></circle><path d=\"M12 2v4M12 18v4M2 12h4M18 12h4\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"></path><circle cx=\"12\" cy=\"12\" r=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"></circle></svg></button>\n<ul id=\"list\" role=\"listbox\" aria-label=\"Adressvorschl\u00e4ge\" hidden></ul>\n</div>\n<div class=\"mapframe\"><div id=\"map\"></div>\n<span class=\"brk tl\"></span><span class=\"brk tr\"></span><span class=\"brk bl\"></span><span class=\"brk br\"></span>\n<div id=\"chip\" class=\"chip\" hidden><svg width=\"16\" height=\"16\" viewBox=\"0 0 18 18\" aria-hidden=\"true\" style=\"flex:none\"><circle cx=\"9\" cy=\"9\" r=\"9\" fill=\"#1F7A33\"></circle><path d=\"M5 9.2 7.8 12 13 6.2\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></svg><span id=\"chiptext\"></span></div>\n<div id=\"status\" class=\"status\" role=\"status\" aria-live=\"polite\" hidden></div>\n</div>\n<div id=\"card\" class=\"mcard\"><div id=\"thumbbox\" class=\"thumb\"><svg class=\"ill\" viewBox=\"0 0 200 140\" width=\"132\" height=\"92\" role=\"img\" aria-label=\"Illustration eines Hauses\"><path d=\"M100 132L190 90L100 48L10 90Z\" fill=\"#BFE0A8\"></path><path d=\"M10 90L40 76L70 90L40 104Z\" fill=\"#F6DCC4\"></path><path d=\"M130 90L160 76L190 90L160 104Z\" fill=\"#F6DCC4\"></path><rect x=\"46\" y=\"104\" width=\"6\" height=\"10\" fill=\"#8A6A47\"></rect><circle cx=\"49\" cy=\"100\" r=\"11\" fill=\"#3E9B54\"></circle><rect x=\"150\" y=\"108\" width=\"6\" height=\"10\" fill=\"#8A6A47\"></rect><circle cx=\"153\" cy=\"104\" r=\"11\" fill=\"#4E9A6B\"></circle><polygon points=\"70,100 100,115 100,89 70,74\" fill=\"#FFF8EC\"></polygon><polygon points=\"100,115 130,100 130,74 100,89\" fill=\"#EAD9C2\"></polygon><polygon points=\"70,74 100,89 100,44\" fill=\"#D9622B\"></polygon><polygon points=\"100,89 130,74 100,44\" fill=\"#B94A22\"></polygon><polygon points=\"82,106 90,110 90,98 82,94\" fill=\"#C9873A\"></polygon><polygon points=\"108,96 120,90 120,82 108,88\" fill=\"#FFD27A\"></polygon></svg><img id=\"snap\" alt=\"Ihr Geb\u00e4ude auf der Karte\"><span class=\"tspin spin\"></span></div>\n<div class=\"info\"><div class=\"found\" id=\"found\"></div>\n</div>\n<div id=\"act\" class=\"act\" hidden>\n<button type=\"button\" id=\"confirm\" class=\"btn\">Ja, das stimmt</button></div>\n</div>\n";
function engine(){
'use strict';

var VERSION = 'v7';
var STYLE_URL = 'https://tiles.openfreemap.org/styles/liberty';
var PHOTON = 'https://photon.komoot.io';
var OVERPASS_URLS = ['https://overpass-api.de/api/interpreter', 'https://overpass.private.coffee/api/interpreter', 'https://overpass.kumi.systems/api/interpreter'];
var opDownUntil = 0, opIdx = 0;
var BBOX_DE = '5.8,47.2,15.1,55.1';
var EMPTY = { type: 'FeatureCollection', features: [] };
var HINT = '';
var TYPES = { house: 'Einfamilienhaus', detached: 'Einfamilienhaus', semidetached_house: 'Doppelhaushälfte', terrace: 'Reihenhaus', apartments: 'Mehrfamilienhaus', residential: 'Wohngebäude', yes: 'Gebäude' };

var $ = function (id) { return document.getElementById(id); };
var input = $('q'), listEl = $('list'), statusEl = $('status'), chipEl = $('chip'), chipText = $('chiptext'), cardEl = $('card'), foundEl = $('found'), confirmBtn = $('confirm');

var map = null, mapReady = null, marker = null, bLayers = [];
var timer = null, searchCtl = null, runId = 0, items = [], active = -1, current = null, pendingEnter = false, searching = false, cache = {};
var searchEl = document.querySelector('.search');

function setStatus(text, busy) {
  statusEl.textContent = '';
  if (text && busy) { var sp = document.createElement('span'); sp.className = 'spin'; sp.setAttribute('aria-hidden', 'true'); statusEl.appendChild(sp); }
  if (text) { var t = document.createElement('span'); t.textContent = text; statusEl.appendChild(t); }
  statusEl.hidden = !text;
}

/* Wartet, bis die Karte nach einer Bewegung fertig geladen ist (mit Zeitlimit) */
function settle(ms) {
  return new Promise(function (resolve) {
    var done = false, t;
    function fin() { if (done) return; done = true; clearTimeout(t); map.off('idle', onIdle); resolve(); }
    function onIdle() { if (!map.isMoving()) fin(); }
    t = setTimeout(fin, ms || 8000);
    map.on('idle', onIdle);
    if (!map.isMoving() && map.loaded()) fin();
  });
}

/* ---------- Geometrie-Helfer ---------- */
function polygonsOf(g) {
  if (!g) return [];
  if (g.type === 'Polygon') return [g.coordinates];
  if (g.type === 'MultiPolygon') return g.coordinates;
  return [];
}

function centroidOf(ring) {
  var n = ring.length > 1 ? ring.length - 1 : ring.length, x = 0, y = 0;
  for (var i = 0; i < n; i++) { x += ring[i][0]; y += ring[i][1]; }
  return [x / n, y / n];
}

function metersBetween(lon1, lat1, lon2, lat2) {
  var dx = (lon2 - lon1) * 111320 * Math.cos(lat1 * Math.PI / 180);
  var dy = (lat2 - lat1) * 110540;
  return Math.sqrt(dx * dx + dy * dy);
}

function inside(ring, lon, lat) {
  var ins = false;
  for (var i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    var xi = ring[i][0], yi = ring[i][1], xj = ring[j][0], yj = ring[j][1];
    if (((yi > lat) !== (yj > lat)) && (lon < (xj - xi) * (lat - yi) / (yj - yi) + xi)) ins = !ins;
  }
  return ins;
}

function areaM2(ring) {
  var lat0 = ring[0][1], lon0 = ring[0][0], sum = 0;
  var pts = ring.map(function (p) { return [(p[0] - lon0) * 111320 * Math.cos(lat0 * Math.PI / 180), (p[1] - lat0) * 110540]; });
  for (var i = 0; i < pts.length - 1; i++) sum += pts[i][0] * pts[i + 1][1] - pts[i + 1][0] * pts[i][1];
  return Math.abs(sum) / 2;
}

/* Punkt, der sicher im Polygon liegt (für die Gebäudesuche nach einem Klick) */
function pointInPoly(poly) {
  var ring = poly[0], c = centroidOf(ring);
  if (inside(ring, c[0], c[1])) return c;
  var p = ring[0];
  return [p[0] + (c[0] - p[0]) * 0.2, p[1] + (c[1] - p[1]) * 0.2];
}

/* Ring um m Meter nach außen versetzen. So liegt die Einfärbung knapp um das
   Gebäude der Karte und flackert nicht, wo beide Wände übereinanderliegen. */
function offsetRing(ring, m) {
  if (!ring || ring.length < 4) return ring;
  var n = ring.length - 1, c = ring[0], kx = 111320 * Math.cos(c[1] * Math.PI / 180), ky = 110540;
  var pts = [], area = 0, i;
  for (i = 0; i < n; i++) pts.push([(ring[i][0] - c[0]) * kx, (ring[i][1] - c[1]) * ky]);
  for (i = 0; i < n; i++) { var j = (i + 1) % n; area += pts[i][0] * pts[j][1] - pts[j][0] * pts[i][1]; }
  var s = area >= 0 ? 1 : -1;
  function unit(a, b) { var dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy); return l < 1e-9 ? [0, 0] : [dx / l, dy / l]; }
  var out = [];
  for (i = 0; i < n; i++) {
    var p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n];
    var e1 = unit(p0, p1), e2 = unit(p1, p2);
    var n1 = [e1[1] * s, -e1[0] * s], n2 = [e2[1] * s, -e2[0] * s];
    var dot = n1[0] * n2[0] + n1[1] * n2[1];
    var k = m / Math.max(1 + dot, 0.35);
    out.push([c[0] + (p1[0] + (n1[0] + n2[0]) * k) / kx, c[1] + (p1[1] + (n1[1] + n2[1]) * k) / ky]);
  }
  out.push([out[0][0], out[0][1]]);
  return out;
}

/* ---------- Vorschau beim Überfahren ---------- */
var hoverRaf = 0, hoverKey = '', selKey = '';
/* ringKey wird auch weiter unten genutzt */

function ringKey(ring) { var c = centroidOf(ring); return Math.round(areaM2(ring)) + ':' + c[0].toFixed(5) + ':' + c[1].toFixed(5); }

function clearHover() {
  hoverKey = '';
  if (map && map.getSource('hover-body')) map.getSource('hover-body').setData(EMPTY);
  if (map) map.getCanvas().style.cursor = '';
}

function updateHover(e) {
  if (!map || !bLayers.length || !map.getSource('hover-body')) return;
  var b = buildingAtClick(e);
  if (!b) { clearHover(); return; }
  var key = ringKey(b.ring);
  map.getCanvas().style.cursor = 'pointer';
  if (key === hoverKey) return;
  hoverKey = key;
  if (key === selKey) { map.getSource('hover-body').setData(EMPTY); return; }   /* schon ausgewählt */
  var fallbackH = parseFloat(b.tags.height) > 0 ? parseFloat(b.tags.height) : 7, feats = [];
  map.queryRenderedFeatures({ layers: bLayers }).forEach(function (f) {
    polygonsOf(f.geometry).forEach(function (poly) {
      var c = centroidOf(poly[0]);
      if (!inside(b.ring, c[0], c[1])) return;
      var h = Number(f.properties && f.properties.render_height), mb = Number(f.properties && f.properties.render_min_height);
      feats.push({ type: 'Feature', properties: { h: (isFinite(h) && h > 0 ? h : fallbackH) + 0.15, b: isFinite(mb) && mb > 0 ? mb : 0 }, geometry: { type: 'Polygon', coordinates: poly.map(function (r, i) { return i === 0 ? offsetRing(r, 0.15) : r; }) } });
    });
  });
  map.getSource('hover-body').setData({ type: 'FeatureCollection', features: feats });
}

/* ---------- Karte ---------- */
var mapStarted = false;
function startMap() { if (mapStarted) return; mapStarted = true; initMap(); }
function whenMap() {
  startMap();
  return new Promise(function (res) { var n = 0; (function w() { if (mapReady) res(mapReady); else if (++n > 600) res(null); else setTimeout(w, 50); })(); });
}
function initMap() {
  if (typeof maplibregl === 'undefined') {
    setStatus('Karte wird geladen …', true);
    var tries = 0, iv = setInterval(function () {
      if (typeof maplibregl !== 'undefined') { clearInterval(iv); setStatus(''); initMap(); }
      else if (++tries > 600) { clearInterval(iv); setStatus('Die Karte konnte nicht geladen werden. Bitte Seite neu laden.'); }
    }, 50);
    return;
  }
  map = new maplibregl.Map({
    container: 'map', style: STYLE_URL, center: [10.45, 51.16], zoom: 5.2,
    pitch: 0, maxPitch: 70, attributionControl: false, preserveDrawingBuffer: true, fadeDuration: 0, cooperativeGestures: true, locale: { 'AttributionControl.ToggleAttribution': 'Quellenangabe ein-/ausblenden', 'AttributionControl.MapFeedback': 'Kartenfeedback', 'FullscreenControl.Enter': 'Vollbild', 'FullscreenControl.Exit': 'Vollbild beenden', 'GeolocateControl.FindMyLocation': 'Meinen Standort finden', 'GeolocateControl.LocationNotAvailable': 'Standort nicht verfügbar', 'LogoControl.Title': 'MapLibre-Logo', 'Map.Title': 'Karte', 'Marker.Title': 'Kartenmarkierung', 'NavigationControl.ResetBearing': 'Nach Norden ausrichten', 'NavigationControl.ZoomIn': 'Vergrößern', 'NavigationControl.ZoomOut': 'Verkleinern', 'Popup.Close': 'Popup schließen', 'TerrainControl.Enable': 'Geländedarstellung aktivieren', 'TerrainControl.Disable': 'Geländedarstellung deaktivieren', 'CooperativeGesturesHandler.WindowsHelpText': 'Zum Zoomen Strg gedrückt halten und scrollen', 'CooperativeGesturesHandler.MacHelpText': 'Zum Zoomen ⌘ gedrückt halten und scrollen', 'CooperativeGesturesHandler.MobileHelpText': 'Karte mit zwei Fingern bewegen' }
  });
  window.VBA_map = map;
  /* Fehlende Symbole des Kartenstils still durch ein leeres Bild ersetzen (keine Konsolenwarnungen) */
  map.on('styleimagemissing', function (e) {
    if (!map.hasImage(e.id)) map.addImage(e.id, { width: 1, height: 1, data: new Uint8Array(4) });
  });
  map.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-right');
  map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), 'top-right');
  mapReady = new Promise(function (resolve) {
    map.on('load', function () {
      var layers = map.getStyle().layers || [], firstSymbol = null, i; try { var DE = function (k) { return ['coalesce', ['get', 'name:de'], ['get', 'name_de'], ['get', k]]; }, EN = /^(name:en|name_en|name:latin|name_latin|name)$/;
  var fix = function (x) { if (Array.isArray(x)) { if (x.length === 2 && x[0] === 'get' && typeof x[1] === 'string' && EN.test(x[1])) return DE(x[1]); return x.map(fix); } return x; };
  layers.forEach(function (ly) { var tf = ly.layout && ly.layout['text-field']; if (!tf) return; var nv = tf;
    if (typeof tf === 'string') { if (!/\{name/.test(tf)) return; var parts = tf.split(/(\{[^}]+\})/).filter(Boolean).map(function (pt) { var m = pt.match(/^\{([^}]+)\}$/); if (!m) return pt; return EN.test(m[1]) ? DE(m[1]) : ['coalesce', ['get', m[1]], '']; }); nv = ['concat'].concat(parts.map(function (q) { return typeof q === 'string' ? q : ['to-string', q]; })); }
    else nv = fix(tf);
    if (JSON.stringify(nv) !== JSON.stringify(tf)) map.setLayoutProperty(ly.id, 'text-field', nv); }); } catch (e) {}
      for (i = 0; i < layers.length; i++) {
        var l = layers[i];
        if (!firstSymbol && l.type === 'symbol') firstSymbol = l.id;
        if (l.type === 'fill-extrusion' && (l['source-layer'] === 'building' || /building/i.test(l.id))) bLayers.push(l.id);
      }
      map.addSource('sel-body', { type: 'geojson', data: EMPTY });
      map.addSource('hover-body', { type: 'geojson', data: EMPTY });
      map.addSource('sel-line', { type: 'geojson', data: EMPTY });
      map.addLayer({ id: 'sel-plot-fill', type: 'fill', source: 'sel-line', paint: { 'fill-color': '#F59E0B', 'fill-opacity': 0.3 } }, firstSymbol || undefined);
      map.addLayer({ id: 'sel-plot-line', type: 'line', source: 'sel-line', paint: { 'line-color': '#F59E0B', 'line-width': 3, 'line-dasharray': [2, 1.5] } }, firstSymbol || undefined);
      map.addLayer({ id: 'sel-body-3d', type: 'fill-extrusion', source: 'sel-body', paint: { 'fill-extrusion-color': '#0E5A6B', 'fill-extrusion-height': ['coalesce', ['get', 'h'], 7], 'fill-extrusion-base': ['coalesce', ['get', 'b'], 0], 'fill-extrusion-opacity': 0.95 } }, firstSymbol || undefined);
      map.addLayer({ id: 'hover-3d', type: 'fill-extrusion', source: 'hover-body', paint: { 'fill-extrusion-color': '#F59E0B', 'fill-extrusion-height': ['coalesce', ['get', 'h'], 7], 'fill-extrusion-base': ['coalesce', ['get', 'b'], 0], 'fill-extrusion-opacity': 0.8 } }, firstSymbol || undefined);
      map.addLayer({ id: 'hover-line', type: 'line', source: 'hover-body', paint: { 'line-color': '#F59E0B', 'line-width': 3 } }, firstSymbol || undefined);
      resolve();
    });
  });
  map.on('click', onMapClick);
  map.on('mousemove', function (e) {
    if (hoverRaf) return;
    hoverRaf = requestAnimationFrame(function () { hoverRaf = 0; updateHover(e); });
  });
  map.getCanvas().addEventListener('mouseleave', clearHover);
  map.on('error', function (e) {
    if (e && e.error && /style|tiles|Failed to fetch/i.test(String(e.error.message || e.error))) {
      setStatus('Kartendaten konnten nicht geladen werden. Bitte später erneut versuchen.');
    }
  });
}

function placeMarker(lat, lon) {
  if (!marker) {
    var d = document.createElement('div');
    d.className = 'dot';
    marker = new maplibregl.Marker({ element: d });
  }
  marker.setLngLat([lon, lat]).addTo(map);
}

/* Auswahl einfärben: parts = [{ poly, h, b }] (Polygon, Höhe, Basishöhe in m) */
var PLOT_M = 7;   /* Näherung: Gebäude plus 7 m Umgriff (echte Flurstücksgrenzen stehen nicht in OpenStreetMap) */
function setSelection(ring, parts) {
  map.getSource('sel-line').setData({ type: 'FeatureCollection', features: [{ type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [offsetRing(ring, PLOT_M)] } }] });
  map.getSource('sel-body').setData({
    type: 'FeatureCollection',
    features: parts.map(function (p) {
      var rings = p.poly.map(function (r, i) { return i === 0 ? offsetRing(r, 0.2) : r; });
      return { type: 'Feature', properties: { h: p.h + 0.25, b: p.b }, geometry: { type: 'Polygon', coordinates: rings } };
    })
  });
}

function clearSelection() {
  map.getSource('sel-line').setData(EMPTY);
  map.getSource('sel-body').setData(EMPTY);
}

/* Nach dem Zoomen: alle gerenderten Gebäudeteile der Karte, die zu diesem Haus gehören
   (Anbau, Erker, höhere Teile), in ihrer echten Höhe einfärben. */
function refine(run, ring, fallbackH, immediate) {
  function go() {
    if (run !== runId || !bLayers.length) return;
    var feats = map.queryRenderedFeatures({ layers: bLayers });
    var parts = [];
    feats.forEach(function (f) {
      polygonsOf(f.geometry).forEach(function (poly) {
        var c = centroidOf(poly[0]);
        if (!inside(ring, c[0], c[1])) return;
        var h = Number(f.properties && f.properties.render_height);
        var b = Number(f.properties && f.properties.render_min_height);
        parts.push({ poly: poly, h: isFinite(h) && h > 0 ? h : fallbackH, b: isFinite(b) && b > 0 ? b : 0 });
      });
    });
    if (parts.length) setSelection(ring, parts);
  }
  if (immediate) go(); else map.once('idle', go);
}

/* ---------- Adresssuche (Photon) ---------- */
function toItem(f) {
  var p = f.properties || {};
  var c = f.geometry && f.geometry.coordinates;
  if (!c) return null;
  var street = p.street || (p.type === 'street' ? p.name : '') || '';
  var first = street ? street + (p.housenumber ? ' ' + p.housenumber : '') : (p.name || '');
  var town = [p.postcode, p.city || p.town || p.village || p.locality || p.district].filter(Boolean).join(' ');
  var line = [first, town].filter(Boolean).join(', ');
  if (!line) return null;
  return { line: line, first: first, town: town, lon: c[0], lat: c[1], hasNumber: !!p.housenumber, osmType: p.osm_type, osmId: p.osm_id };
}

function hideList() { listEl.hidden = true; input.setAttribute('aria-expanded', 'false'); active = -1; }

function renderList() {
  listEl.textContent = '';
  if (!items.length) { hideList(); return; }
  items.forEach(function (it, i) {
    var li = document.createElement('li');
    li.setAttribute('role', 'option');
    li.id = 'opt-' + i;
    li.setAttribute('aria-selected', i === active ? 'true' : 'false');
    var box = document.createElement('div');
    var b = document.createElement('strong');
    b.textContent = it.first || it.line;
    var s = document.createElement('small');
    s.textContent = it.town;
    box.appendChild(b); box.appendChild(s);
    li.appendChild(box);
    li.addEventListener('mousedown', function (e) { e.preventDefault(); pick(it); });
    listEl.appendChild(li);
  });
  listEl.hidden = false;
  input.setAttribute('aria-expanded', 'true');
}

function setSearching(on) {
  searching = on;
  searchEl.classList.toggle('busy', on);
  input.setAttribute('aria-busy', on ? 'true' : 'false');
}

function showMessage(text, spin) {
  items = []; active = -1;
  listEl.textContent = '';
  var li = document.createElement('li');
  li.className = 'msg';
  if (spin) { var sp = document.createElement('span'); sp.className = 'spin'; sp.setAttribute('aria-hidden', 'true'); li.appendChild(sp); }
  var t = document.createElement('span'); t.textContent = text; li.appendChild(t);
  listEl.appendChild(li);
  listEl.hidden = false;
  input.setAttribute('aria-expanded', 'true');
}

async function suggest(text) {
  var key = text.toLowerCase();
  if (cache[key]) { items = cache[key]; active = -1; setSearching(false); finishSuggest(); return; }
  if (searchCtl) searchCtl.abort();
  var ctl = searchCtl = new AbortController();
  var url = PHOTON + '/api/?' + new URLSearchParams({ q: text, limit: '6', lang: 'de', bbox: BBOX_DE });
  try {
    var r = await fetch(url, { signal: ctl.signal });
    if (!r.ok) throw new Error('photon ' + r.status);
    var j = await r.json();
    items = (j.features || []).filter(function (f) { var cc = f.properties && f.properties.countrycode; return !cc || cc === 'DE'; })
      .map(toItem).filter(Boolean)
      .sort(function (a, b) { return (b.hasNumber ? 1 : 0) - (a.hasNumber ? 1 : 0); });
    cache[key] = items;
    active = -1;
    setSearching(false);
    finishSuggest();
  } catch (e) {
    if (e.name === 'AbortError') return;
    setSearching(false);
    pendingEnter = false;
    showMessage('Die Adresssuche ist gerade nicht erreichbar. Bitte kurz warten und weitertippen.', false);
  }
}

function finishSuggest() {
  if (!items.length) { pendingEnter = false; showMessage('Keine passende Adresse gefunden.', false); return; }
  if (pendingEnter) { pendingEnter = false; pick(items[0]); return; }
  renderList();
}

input.addEventListener('input', function () {
  searchEl.classList.toggle('empty', !input.value.trim());
  window.dispatchEvent(new CustomEvent('vba:query', { detail: input.value }));
  clearTimeout(timer);
  pendingEnter = false;
  var v = input.value.trim();
  if (v.length < 3) { if (searchCtl) searchCtl.abort(); setSearching(false); hideList(); return; }
  /* sofort Rückmeldung geben, nicht erst nach der Antwort des Dienstes */
  setSearching(true);
  showMessage('Adressen werden gesucht …', true);
  timer = setTimeout(function () { suggest(v); }, 200);
});
input.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') { hideList(); return; }
  if (e.key === 'Enter') {
    if (listEl.hidden && !searching) return;
    e.preventDefault();
    if (active >= 0 && items[active]) pick(items[active]);
    else if (items[0]) pick(items[0]);
    else if (searching) pendingEnter = true;   /* Treffer folgt gleich, dann automatisch übernehmen */
    return;
  }
  if (listEl.hidden || !items.length) return;
  if (e.key === 'ArrowDown') { e.preventDefault(); active = (active + 1) % items.length; renderList(); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); active = (active - 1 + items.length) % items.length; renderList(); }
});
input.addEventListener('blur', function () { setTimeout(hideList, 120); });

/* ---------- Gebäude finden (Overpass) ---------- */
async function overpass(body) {
  if (Date.now() < opDownUntil) throw new Error('overpass down');
  var payload = 'data=' + encodeURIComponent('[out:json][timeout:15];' + body);
  for (var n = 0; n < OVERPASS_URLS.length; n++) {
    var idx = (opIdx + n) % OVERPASS_URLS.length;
    var ctl = new AbortController();
    var t = setTimeout(function () { ctl.abort(); }, 2500);
    try {
      var r = await fetch(OVERPASS_URLS[idx], { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: payload, signal: ctl.signal });
      if (!r.ok) throw new Error('overpass ' + r.status);
      var j = await r.json();
      opIdx = idx;
      return j.elements || [];
    } catch (e) { /* nächsten Server probieren */ }
    finally { clearTimeout(t); }
  }
  opDownUntil = Date.now() + 60000;   /* 1 Minute lang nicht erneut warten, Kartendaten reichen */
  throw new Error('overpass down');
}

function toRing(el) {
  var pts = null;
  if (el.type === 'way' && el.geometry) pts = el.geometry;
  else if (el.type === 'relation' && el.members) {
    for (var i = 0; i < el.members.length; i++) {
      var m = el.members[i];
      if (m.role === 'outer' && m.geometry) { pts = m.geometry; break; }
    }
  }
  if (!pts || pts.length < 3) return null;
  var ring = pts.map(function (p) { return [p.lon, p.lat]; });
  var a = ring[0], z = ring[ring.length - 1];
  if (a[0] !== z[0] || a[1] !== z[1]) ring.push([a[0], a[1]]);
  return ring.length >= 4 ? ring : null;
}

function pickFrom(cands, lat, lon, maxDist, preferLargest) {
  var hits = cands.filter(function (c) { return inside(c.ring, lon, lat); });
  hits.sort(function (a, b) { return preferLargest ? b.area - a.area : a.area - b.area; });
  if (hits[0]) return hits[0];
  var best = null, bestD = maxDist;
  cands.forEach(function (c) {
    var d = Infinity;
    c.ring.forEach(function (p) { d = Math.min(d, metersBetween(lon, lat, p[0], p[1])); });
    if (d <= bestD) { bestD = d; best = c; }
  });
  return best;
}

function pickBuilding(els, lat, lon, maxDist) {
  var cands = [];
  els.forEach(function (el) {
    var tags = el.tags || {};
    if (!tags.building) return;
    var ring = toRing(el);
    if (!ring) return;
    cands.push({ el: el, tags: tags, ring: ring, area: areaM2(ring) });
  });
  return pickFrom(cands, lat, lon, maxDist, false);
}

/* Gebäude aus den Kartenkacheln, falls OpenStreetMap keinen Umriss mit Daten liefert */
function tileCand(poly, props) {
  var h = Number(props && props.render_height);
  var tags = { building: 'yes' };
  if (isFinite(h) && h > 0) tags.height = String(h);
  return { el: { type: 'kartengebaeude', id: null }, tags: tags, ring: poly[0], area: areaM2(poly[0]) };
}

function fromTile(f) {
  var polys = polygonsOf(f.geometry);
  if (!polys.length) return null;
  var best = polys.reduce(function (a, p) { return areaM2(p[0]) > areaM2(a[0]) ? p : a; });
  return tileCand(best, f.properties);
}

/* Fallback ohne Overpass: Gebäude direkt aus den sichtbaren Kartenkacheln nehmen */
async function tileBuildingNear(lat, lon, maxDist) {
  await settle(2500);
  if (!bLayers.length) return null;
  var p = nearestPiece(map.queryRenderedFeatures({ layers: bLayers }), lon, lat, maxDist);
  return p ? growPiece(p) : null;
}

async function findBuilding(item) {
  var els = [];
  if (item.osmType === 'W' && item.osmId) {
    try { els = await overpass('way(' + item.osmId + ');out tags geom;'); } catch (e) { els = []; }
    var own = pickBuilding(els, item.lat, item.lon, 40);
    if (own) return own;
  }
  els = await overpass('(way(around:35,' + item.lat + ',' + item.lon + ')["building"];relation(around:35,' + item.lat + ',' + item.lon + ')["building"];);out tags geom;');
  return pickBuilding(els, item.lat, item.lon, 35);
}

/* JSON mit hartem Zeitlimit, auch für das Lesen der Antwort */
function getJSON(url, ms) {
  var ctl = new AbortController(), t = setTimeout(function () { ctl.abort(); }, ms || 3500), t0 = performance.now(), host = url.split('/')[2];
  return fetch(url, { signal: ctl.signal }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })
    .then(function (j) { if (window.console) console.info('[Kartensuche] ' + host + ': ' + Math.round(performance.now() - t0) + ' ms' + (j ? '' : ' (keine Antwort)')); return j; })
    .finally(function () { clearTimeout(t); });
}

async function photonReverse(lat, lon, layer) {
  var q = { lon: String(lon), lat: String(lat), lang: 'de', limit: '10', radius: '0.06' };
  if (layer) q.layer = layer;
  var j = await getJSON(PHOTON + '/reverse?' + new URLSearchParams(q), 3500);
  return ((j && j.features) || []).map(function (f) { var it = toItem(f); if (it) it.dist = metersBetween(lon, lat, it.lon, it.lat); return it; }).filter(Boolean);
}

async function nominatimReverse(lat, lon) {
  var j = await getJSON('https://nominatim.openstreetmap.org/reverse?' + new URLSearchParams({ format: 'jsonv2', lat: String(lat), lon: String(lon), zoom: '18', addressdetails: '1', 'accept-language': 'de' }), 3500);
  if (!j || !j.address) return null;
  var a = j.address, road = a.road || a.pedestrian || a.footway || a.path || '';
  var town = a.city || a.town || a.village || a.municipality || a.hamlet || '';
  var first = road ? road + (a.house_number ? ' ' + a.house_number : '') : '';
  var line = [first, [a.postcode, town].filter(Boolean).join(' ')].filter(Boolean).join(', ');
  return line ? { line: line, hasNumber: !!(road && a.house_number), dist: metersBetween(lon, lat, Number(j.lon), Number(j.lat)) } : null;
}

/* Adresse zu einem Gebäude: eigene OSM-Tags, sonst Nominatim und Photon GLEICHZEITIG,
   die erste genaue Antwort gewinnt. Höchstens ca. 3,5 s. */
var revCache = {};
async function reverse(lat, lon, tags) {
  tags = tags || {};
  var ownFirst = tags['addr:street'] && tags['addr:housenumber'] ? tags['addr:street'] + ' ' + tags['addr:housenumber'] : '';
  var ownTown = [tags['addr:postcode'], tags['addr:city']].filter(Boolean).join(' ');
  if (ownFirst && ownTown) return { line: ownFirst + ', ' + ownTown, exact: true };
  var key = lat.toFixed(5) + ',' + lon.toFixed(5);
  if (revCache[key]) return revCache[key];
  function near(l) { return l.filter(function (i) { return i.hasNumber && i.dist <= 60; }).sort(function (a, b) { return a.dist - b.dist; })[0]; }
  var nm = null, ph = [];
  var exact = await new Promise(function (resolve) {
    var left = 2;
    function done() { if (--left === 0) resolve(null); }
    nominatimReverse(lat, lon).then(function (r) { nm = r; if (r && r.hasNumber && r.dist <= 60) resolve({ line: r.line, exact: true }); done(); });
    photonReverse(lat, lon, 'house').then(function (l) { ph = l; var n = near(l); if (n) resolve({ line: n.line, exact: true }); done(); });
  });
  var res = exact;
  if (!res && ownFirst) { var nmTown = nm && nm.line.indexOf(',') > -1 ? nm.line.split(',').slice(1).join(',').trim() : ''; res = { line: ownFirst + (nmTown ? ', ' + nmTown : ''), exact: true }; }
  if (!res && nm && nm.dist <= 150) res = { line: nm.line, exact: false };
  if (!res) { var st = ph.filter(function (i) { return i.dist <= 150; })[0]; if (st) res = { line: st.line, exact: false }; }
  res = res || { line: '', exact: false };
  if (res.line) revCache[key] = res;
  return res;
}

/* ---------- Auswahl anzeigen ---------- */
function describe(b, address, lat, lon) {
  var t = b.tags;
  var levels = parseInt(t['building:levels'], 10);
  var year = (/\d{4}/.exec(t.start_date || '') || [null])[0];
  var height = parseFloat(t.height);
  if (!(height > 0)) height = levels > 0 ? levels * 3 + 1 : 7;
  return {
    address: address, lat: lat, lon: lon,
    osm: b.el.id ? { type: b.el.type, id: b.el.id } : null,
    polygon: b.ring,
    buildingType: TYPES[t.building] || 'Gebäude',
    footprintM2: Math.round(b.area),
    levels: levels > 0 ? levels : null,
    buildYear: year ? Number(year) : null,
    heightM: height
  };
}

function setFound(address, approx) {
  foundEl.textContent = address ? (approx ? 'Ungefähr: ' + address : address) : 'Gebäude gewählt, Adresse unbekannt';
}

function showCard(info, address, approx, pending) {
  if (!manualT) gtype = /Mehrfamilien/.test(info.buildingType) ? 'mfh' : 'efh'; renderTypes();
  if (pending) foundEl.textContent = 'Adresse wird ermittelt …'; else setFound(address, approx);
  confirmBtn.disabled = false;
  confirmBtn.textContent = 'Ja, das stimmt';
  actEl.hidden = false; foundEl.classList.remove('muted');
  setTimeout(function () { cardEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, 80);
  cardEl.classList.remove('pop'); void cardEl.offsetWidth; cardEl.classList.add('pop');
  if (current) { current.gtype = gtype; window.dispatchEvent(new CustomEvent('vba:building', { detail: current })); }
}

async function select(b, address, lat, lon, run, moveCamera, approx) {
  await whenMap();
  if (run !== runId) return;
  var info = describe(b, address, lat, lon);
  current = info;
  var lons = b.ring.map(function (p) { return p[0]; }), lats = b.ring.map(function (p) { return p[1]; });
  var minLon = Math.min.apply(null, lons), maxLon = Math.max.apply(null, lons), minLat = Math.min.apply(null, lats), maxLat = Math.max.apply(null, lats);
  selKey = ringKey(b.ring);
  clearHover();
  setSelection(b.ring, [{ poly: [b.ring], h: info.heightM, b: 0 }]);
  snap(run, centroidOf(b.ring));
  if (marker) marker.remove();   /* Gebäude ist jetzt komplett markiert, der Punkt wird nicht mehr gebraucht */
  if (moveCamera) {
    fitTo(b.ring, 900);
    refine(run, b.ring, info.heightM, false);
  } else {
    refine(run, b.ring, info.heightM, true);
  }
  chipText.textContent = address ? (approx ? 'Ungefähr: ' + address : address) : 'Gebäude gewählt';
  chipEl.hidden = false;
  if (address) setStatus(HINT);
  showCard(info, address, approx, !address && approx);
}

async function pick(item) {
  window.dispatchEvent(new Event('vba:reset'));
  hideList();
  input.value = item.line;
  var run = ++runId;
  current = null;
  cardIdle('Suche Gebäude …'); thumbBox.classList.add('loading');
  chipEl.hidden = true;
  setStatus('Suche Gebäude …', true);
  if (!map) return;
  await whenMap();
  clearSelection();
  placeMarker(item.lat, item.lon);
  map.flyTo({ center: [item.lon, item.lat], zoom: 16.8, pitch: 40, bearing: -15, duration: 800 });
  try {
    var opP = findBuilding(item).catch(function () { return null; });   /* läuft im Hintergrund */
    var b = await tileBuildingNear(item.lat, item.lon, 35);            /* sofort aus den Kacheln */
    if (run !== runId) return;
    if (!b) { b = await opP; if (run !== runId) return; }               /* nur dann auf Overpass warten */
    if (b) {
      await select(b, item.line, item.lat, item.lon, run, true, false);
      if (run !== runId) return;
      if (!b.el.id) {   /* Kachel-Gebäude: Details aus OpenStreetMap nachladen, wenn sie bald kommen */
        var ob = await Promise.race([opP, sleep(5000, null)]);
        if (run !== runId) return;
        if (ob && ob.el.id) await select(ob, item.line, item.lat, item.lon, run, false, false);
      }
    } else { setStatus('Adresse gefunden, aber kein Gebäudeumriss. Tippen Sie Ihr Haus auf der Karte an.'); }
  } catch (e) {
    if (run === runId) setStatus('Gebäudedaten gerade nicht erreichbar. Tippen Sie Ihr Haus auf der Karte an oder versuchen Sie es später erneut.');
  }
}

/* Abstand (m) eines Punkts zum Polygon, 0 wenn er darin liegt */
function distToRingM(ring, lon, lat) {
  if (inside(ring, lon, lat)) return 0;
  var kx = 111320 * Math.cos(lat * Math.PI / 180), ky = 110540, best = Infinity;
  for (var i = 0; i < ring.length - 1; i++) {
    var ax = (ring[i][0] - lon) * kx, ay = (ring[i][1] - lat) * ky, bx = (ring[i + 1][0] - lon) * kx, by = (ring[i + 1][1] - lat) * ky;
    var dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy;
    var t = l2 ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / l2)) : 0;
    var px = ax + t * dx, py = ay + t * dy;
    best = Math.min(best, Math.sqrt(px * px + py * py));
  }
  return best;
}

function ringInside(outer, inner) {
  for (var i = 0; i < inner.length - 1; i++) if (!inside(outer, inner[i][0], inner[i][1])) return false;
  return true;
}

/* Ein Kachel-Objekt kann VIELE Gebäude enthalten (MultiPolygon). Deshalb wird nie das Objekt als Ganzes
   oder dessen größtes Polygon genommen, sondern genau das Polygon, das dem Punkt am nächsten liegt. */
function nearestPiece(feats, lon, lat, maxD) {
  var best = null;
  feats.forEach(function (f) {
    polygonsOf(f.geometry).forEach(function (poly) {
      var d = distToRingM(poly[0], lon, lat), area = areaM2(poly[0]);
      var score = d + (area < 40 ? 100 : 0);   /* winzige Teile (Gauben, Erker) nur im Notfall */
      if (!best || score < best.score - 0.01 || (Math.abs(score - best.score) <= 0.01 && area < best.area)) best = { score: score, d: d, poly: poly, props: f.properties, area: area };
    });
  });
  return best && best.d <= maxD ? tileCand(best.poly, best.props) : null;
}

/* Gehört das Polygon zu einem größeren Hauptgebäude (voll darin enthalten, höchstens 1500 m²), das nehmen */
var growCache = { key: '', val: null };
function growPiece(piece) {
  var k = ringKey(piece.ring);
  if (growCache.key === k) return growCache.val;
  var best = piece;
  map.queryRenderedFeatures({ layers: bLayers }).forEach(function (f) {
    polygonsOf(f.geometry).forEach(function (poly) {
      var a = areaM2(poly[0]);
      if (a > best.area && a <= 1500 && ringInside(poly[0], piece.ring)) best = tileCand(poly, f.properties);
    });
  });
  growCache = { key: k, val: best };
  return best;
}

function buildingAtClick(e) {
  if (!bLayers.length) return null;
  var hits = map.queryRenderedFeatures(e.point, { layers: bLayers });
  var p = nearestPiece(hits, e.lngLat.lng, e.lngLat.lat, 25);   /* 25 m Toleranz: Klick aufs Dach oder an die Wand bei geneigter Karte */
  return p ? growPiece(p) : null;
}

function sleep(ms, v) { return new Promise(function (r) { setTimeout(function () { r(v); }, ms); }); }

function setAddress(rv) {
  input.value = rv.line;
  searchEl.classList.toggle('empty', !rv.line);
  window.dispatchEvent(new CustomEvent('vba:query', { detail: rv.line }));
  if (current) current.address = rv.line;
  if (current) { current.gtype = gtype; window.dispatchEvent(new CustomEvent('vba:building', { detail: current })); }
  chipText.textContent = rv.line ? (rv.exact ? rv.line : 'Ungefähr: ' + rv.line) : 'Gebäude gewählt, Adresse unbekannt';
  setFound(rv.line, !rv.exact);
}

/* Antippen: Haus sofort markieren, danach Details (OpenStreetMap) und Adresse nachladen.
   Jeder neue Klick bricht den vorherigen Ablauf ab (runId). */
async function onMapClick(e) {
  var run = ++runId;
  window.dispatchEvent(new Event('vba:reset'));
  try {
    var b = buildingAtClick(e);
    var ground = [e.lngLat.lng, e.lngLat.lat];
    if (!b) {
      setStatus('Suche Gebäude …', true);
      var els0 = await Promise.race([overpass('(way(around:8,' + ground[1] + ',' + ground[0] + ')["building"];relation(around:8,' + ground[1] + ',' + ground[0] + ')["building"];);out tags geom;').catch(function () { return []; }), sleep(4000, [])]);
      if (run !== runId) return;
      b = pickBuilding(els0, ground[1], ground[0], 8);
      if (!b) { setStatus('Dort wurde kein Gebäude gefunden. Tippen Sie direkt auf ein Haus.'); return; }
    }
    var pp = pointInPoly([b.ring]);
    await select(b, '', pp[1], pp[0], run, true, true);
    if (run !== runId) return;
    chipText.textContent = 'Adresse wird ermittelt …';
    setStatus('Adresse wird ermittelt …', true);
    /* Adresse und OSM-Details parallel laden, die Adresse erscheint sofort, wenn sie da ist */
    var haveExact = false;
    var tA = performance.now();
    reverse(pp[1], pp[0], b.tags).then(function (rv) {
      if (window.console) console.info('[Kartensuche] Adresse nach ' + Math.round(performance.now() - tA) + ' ms');
      if (run !== runId || haveExact) return;
      setAddress(rv); setStatus(HINT);
    });
    var els = await Promise.race([overpass('(way(around:6,' + pp[1] + ',' + pp[0] + ')["building"];relation(around:6,' + pp[1] + ',' + pp[0] + ')["building"];);out tags geom;').catch(function () { return []; }), sleep(4000, [])]);
    if (run !== runId) return;
    var ob = pickBuilding(els, pp[1], pp[0], 0);
    if (ob && inside(ob.ring, pp[0], pp[1]) && ob.area >= b.area * 0.5) {
      var t = ob.tags;
      if (t['addr:street'] && t['addr:housenumber'] && (t['addr:postcode'] || t['addr:city'])) {
        haveExact = true;
        setAddress({ line: t['addr:street'] + ' ' + t['addr:housenumber'] + ', ' + [t['addr:postcode'], t['addr:city']].filter(Boolean).join(' '), exact: true });
        setStatus(HINT);
      }
      var addrNow = current ? current.address : '';
      b = ob;
      await select(b, addrNow, pp[1], pp[0], run, false, !addrNow);
    }
  } catch (err) {
    if (run === runId) setStatus('Gebäudedaten gerade nicht erreichbar. Bitte später erneut versuchen.');
  }
}

/* ---------- Bestätigung ---------- */
confirmBtn.addEventListener('click', function () {
  if (!current) return;
  confirmBtn.disabled = true;
  confirmBtn.textContent = 'Bestätigt';
  current.gtype = gtype;
  window.dispatchEvent(new CustomEvent('vba:building', { detail: current }));
  setStatus('');
  if (typeof window.VBA_onConfirm === 'function') window.VBA_onConfirm(current);
});

if (window.console && console.info) console.info('[Kartensuche] ' + VERSION);

var thumbBox = document.getElementById('thumbbox'), actEl = document.getElementById('act');
function cardIdle(text) { actEl.hidden = true; foundEl.textContent = text || 'Noch kein Haus gewählt'; foundEl.classList.add('muted'); }
var manualT = false; window.addEventListener('vba:reset', function () { manualT = false; });
var gtype = 'efh', snapEl = document.getElementById('snap'), typeBtns = Array.prototype.slice.call(document.querySelectorAll('#vbaMap .types button'));
function renderTypes() { typeBtns.forEach(function (bt) { bt.setAttribute('aria-pressed', bt.getAttribute('data-t') === gtype ? 'true' : 'false'); }); var gh = document.getElementById('gewHint'); if (gh) gh.hidden = gtype !== 'gew'; }
typeBtns.forEach(function (bt) { bt.addEventListener('click', function () {
  gtype = bt.getAttribute('data-t'); renderTypes(); manualT = true;
  if (current) { current.gtype = gtype; window.dispatchEvent(new CustomEvent('vba:building', { detail: current })); }
}); });
/* Ausschnitt der Karte rund um das Gebäude als Vorschaubild */
function snap(run, c) {
  thumbBox.classList.add('loading');
  var done = false, tm = 0;
  function cap() {
    if (done) return; done = true; clearTimeout(tm); map.off('idle', cap);
    if (run !== runId) return;
    try {
      var cv = map.getCanvas(), k = cv.width / cv.clientWidth, p = map.project(c);
      var h = Math.min(cv.height * 0.7, 260 * k), w = h * 112 / 78;
      var x = Math.max(0, Math.min(cv.width - w, p.x * k - w / 2)), y = Math.max(0, Math.min(cv.height - h, p.y * k - h / 2));
      var o = document.createElement('canvas'); o.width = 336; o.height = 234;
      o.getContext('2d').drawImage(cv, x, y, w, h, 0, 0, 336, 234);
      snapEl.src = o.toDataURL('image/jpeg', 0.85); thumbBox.classList.add('has'); thumbBox.classList.remove('loading');
    } catch (e) { thumbBox.classList.remove('loading'); }
  }
  /* nicht auf das komplette Laden aller Kacheln warten: nach dem Kameraflug höchstens 0,6 s */
  function after() { map.once('idle', cap); tm = setTimeout(cap, 600); }
  setTimeout(function () { if (map.isMoving()) map.once('moveend', after); else after(); }, 60);
}
/* Standort statt Eingabe */
var locBtn = document.getElementById('locate');
locBtn.addEventListener('click', function () {
  if (!navigator.geolocation) { setStatus('Ihr Browser gibt keinen Standort heraus. Bitte Adresse eintippen.'); return; }
  locBtn.classList.add('busy'); hideList();
  setStatus('Standort wird ermittelt …', true);
  navigator.geolocation.getCurrentPosition(async function (pos) {
    locBtn.classList.remove('busy');
    var lon = pos.coords.longitude, lat = pos.coords.latitude;
    await whenMap();
    map.flyTo({ center: [lon, lat], zoom: 18, pitch: 45, bearing: -15, duration: 900 });
    await new Promise(function (r) { map.once('moveend', r); });
    await settle(2500);
    var pt = map.project([lon, lat]);
    onMapClick({ point: [[pt.x - 40, pt.y - 40], [pt.x + 40, pt.y + 40]], lngLat: { lng: lon, lat: lat } });
  }, function (err) {
    locBtn.classList.remove('busy');
    setStatus(err.code === 1 ? 'Standort nicht freigegeben. Bitte Adresse eintippen.' : 'Standort nicht gefunden. Bitte Adresse eintippen.');
  }, { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 });
});
/* Verbindungen zu den Diensten schon vorab aufbauen */
['https://tiles.openfreemap.org', 'https://photon.komoot.io', 'https://nominatim.openstreetmap.org', 'https://overpass-api.de'].forEach(function (h) {
  var l = document.createElement('link'); l.rel = 'preconnect'; l.href = h; l.crossOrigin = 'anonymous'; document.head.appendChild(l);
});
/* Gebäude mit etwas Umgebung einpassen, Rand passend zur Kartengröße */
function fitTo(ring, dur) {
  var lons = ring.map(function (p) { return p[0]; }), lats = ring.map(function (p) { return p[1]; });
  var el = map.getContainer(), pad = Math.round(Math.min(el.clientWidth, el.clientHeight) * 0.3);
  map.fitBounds([[Math.min.apply(null, lons), Math.min.apply(null, lats)], [Math.max.apply(null, lons), Math.max.apply(null, lats)]], { padding: pad, maxZoom: 18.2, pitch: 45, bearing: -18, duration: dur });
}
window.VBA_refit = function () { if (map && current && current.polygon) { map.resize(); fitTo(current.polygon, 300); } };

cardIdle();
window.VBA_setQuery = function (v) { input.value = v; searchEl.classList.toggle('empty', !v); };
window.VBA_setType = function (t) { gtype = t; renderTypes(); manualT = true; if (current) { current.gtype = gtype; window.dispatchEvent(new CustomEvent('vba:building', { detail: current })); } };
window.VBA_reset = function () { runId++; input.value = ''; searchEl.classList.add('empty'); hideList(); cardIdle(); thumbBox.classList.remove('has', 'loading'); chipEl.hidden = true; current = null; if (map && map.getSource('sel-line')) { clearSelection(); if (marker) marker.remove(); map.flyTo({ center: [10.45, 51.16], zoom: 5.2, pitch: 0, bearing: 0 }); } setStatus(''); };
requestAnimationFrame(function () { if (window.requestIdleCallback) window.requestIdleCallback(startMap, { timeout: 1200 }); else setTimeout(startMap, 100); });
setTimeout(startMap, 2500);

}
window.VBA={mount:function(slot){if(!slot)return;
if(!w){var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);w=document.createElement('div');w.id='vbaMap';w.innerHTML=html;slot.appendChild(w);engine();return;}
if(w.parentNode!==slot){slot.appendChild(w);if(window.VBA_map)setTimeout(function(){window.VBA_map.resize()},30);}}};})();
