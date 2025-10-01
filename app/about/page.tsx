import Breadcrumbs from '../../components/Breadcrumbs'


export default function About() {
return (
<div>
<Breadcrumbs items={[{label:'Home', href:'/'},{label:'About', href:'/about'}]} />
<h1>About</h1>
<p>Name: <strong>Michelle Theresa</strong></p>
<p>Student Number: <strong>22586696</strong></p>
<h2>How to use</h2>
<p>Watch this short walkthrough:</p>
<div style={{maxWidth:640}}>
<iframe width="100%" height="360" title="demo" src="https://www.youtube.com/embed/dBu4Rw62v8U" allowFullScreen aria-label="walkthrough video" />
</div>
</div>
)
}