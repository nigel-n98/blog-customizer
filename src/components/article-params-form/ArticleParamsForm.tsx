import { FormEvent, useRef, useState } from 'react';
import clsx from 'clsx';
import {
	AppStateProprs,
	OptionType,
	backgroundColors,
	contentWidthArr,
	defaultArticleState,
	fontColors,
	fontFamilyOptions,
	fontSizeOptions,
} from 'src/constants/articleProps';
import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { RadioGroup } from 'src/ui/radio-group';
import { Select } from 'src/ui/select';
import { Separator } from 'src/ui/separator';
import { Text } from 'src/ui/text';
import { useClose } from 'src/ui/hooks/useClose';
import styles from './ArticleParamsForm.module.scss';

type TArticleParamsForm = {
	FormStateOptions: AppStateProprs;
	onChange: (option: AppStateProprs) => void;
};

export const ArticleParamsForm = ({
	onChange,
	FormStateOptions,
}: TArticleParamsForm) => {
	const [formIsOpen, setFormIsOpen] = useState(false);
	const [formState, setFormState] = useState<AppStateProprs>(FormStateOptions);
	const rootRef = useRef<HTMLDivElement>(null);

	const toggleForm = (open?: boolean) => {
		setFormIsOpen((prev) => open ?? !prev);
		setFormState(FormStateOptions);
	};

	const handleChange =
		(field: keyof AppStateProprs) => (option: OptionType) => {
			setFormState((prev) => ({ ...prev, [field]: option }));
		};

	const handleSubmit = (e: FormEvent) => {
		e.preventDefault();
		onChange(formState);
	};

	const handleReset = (e: FormEvent) => {
		e.preventDefault();
		onChange(defaultArticleState);
		setFormState(defaultArticleState);
	};

	useClose({ isOpen: formIsOpen, onClose: () => toggleForm(false), rootRef });

	return (
		<div ref={rootRef}>
			<ArrowButton onClick={() => toggleForm()} isOpen={formIsOpen} />
			<aside
				className={clsx(styles.container, formIsOpen && styles.container_open)}>
				<form
					className={styles.form}
					onSubmit={handleSubmit}
					onReset={handleReset}
					style={{ background: FormStateOptions.backgroundColor.value }}>
					<Text as='h2' size={31} weight={800} uppercase dynamicLite>
						задайте параметры
					</Text>

					<Select
						selected={formState.fontFamilyOption}
						options={fontFamilyOptions}
						title='шрифт'
						onChange={handleChange('fontFamilyOption')}
					/>

					<RadioGroup
						selected={formState.fontSizeOption}
						name='fontSize'
						options={fontSizeOptions}
						title='Размер шрифта'
						onChange={handleChange('fontSizeOption')}
					/>

					<Select
						selected={formState.fontColor}
						options={fontColors}
						title='цвет шрифта'
						onChange={handleChange('fontColor')}
					/>

					<Separator />

					<Select
						selected={formState.backgroundColor}
						options={backgroundColors}
						title='цвет фона'
						onChange={handleChange('backgroundColor')}
					/>

					<Select
						selected={formState.contentWidth}
						options={contentWidthArr}
						title='ширина контента'
						onChange={handleChange('contentWidth')}
					/>

					<div className={styles.bottomContainer}>
						<Button title='Сбросить' type='clear' htmlType='reset' />
						<Button title='Применить' type='apply' htmlType='submit' />
					</div>
				</form>
			</aside>
		</div>
	);
};
