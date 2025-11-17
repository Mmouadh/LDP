import{r as s,j as o}from"./index-DKmiGxYc.js";import{c as i}from"./createLucideIcon-DsFTCJqI.js";/**
 * @license lucide-react v0.545.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],a=i("arrow-up",n);function u(){const[r,e]=s.useState(!1);s.useEffect(()=>{const t=()=>{window.scrollY>300?e(!0):e(!1)};return window.addEventListener("scroll",t),()=>window.removeEventListener("scroll",t)},[]);const l=()=>{window.scrollTo({top:0,behavior:"smooth"})};return o.jsx(o.Fragment,{children:r&&o.jsxs("button",{onClick:l,className:"fixed bottom-4 left-4 bg-blue-400 text-gray-900 p-3 rounded-full shadow-lg hover:bg-blue-300 transition-all",title:"Back to top",children:[o.jsx(a,{size:25})," "]})})}export{u as default};
