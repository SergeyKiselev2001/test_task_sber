import classes from './Button.module.css'

interface Props {
    name: string;
    onClick: VoidFunction;
}

export const Button = ({ name, onClick }: Props) => {
    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
        if (e.key === 'Enter') onClick();
    };

    return <div
        className={classes.button}
        onClick={onClick}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        role='button'
    >{name}</div>
}