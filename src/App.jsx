import Header from './components/Header'

function WayToTeach() {
    return (
        <li>
            <p>
                <strong>Materials of our choice.</strong>Ultimate Safety
                &Tenderness:the material features an incredibly soft pile
                that you will want to touch again and again. it is fully
                hypoallergenic and comfortable even for the most sensitive
                skin or gentle paws.
            </p>
        </li>
    )
}

export default function App() {
    return (
        <div>
            <Header/>
            <main>
                <section>
                    <h3>Why our pet beds are the perfect choice for your pet</h3>

                    <ul>
                        <WayToTeach />
                        <WayToTeach />
                        <WayToTeach />
                    </ul>
                </section>
            </main>
        </div>
    )
}
