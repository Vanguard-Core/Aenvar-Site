interface Props {
    title: string
    subtitle: string
}

export default function SectionTitle({
    title,
    subtitle
}: Props) {

    return (

        <div className="mb-16 text-center">

            <p className="mb-3 uppercase tracking-[4px] text-blue-500 font-semibold">

                {subtitle}

            </p>

            <h2 className="text-4xl lg:text-5xl font-bold text-white">

                {title}

            </h2>

        </div>

    )

}