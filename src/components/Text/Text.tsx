interface Props {
    children: string
}

export const Text = ({ children }: Props) => {
    return <span style={{ color: 'black' }}>{children}</span>
}