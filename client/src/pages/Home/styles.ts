import styled from "styled-components";
import { Link } from "react-router-dom";

export const Screen = styled.div`
	width: 100%;

	display: flex;
	flex-direction: column;
	align-items: center;
`;

export const HomeContainer = styled.main`
	width: min(100%, 40rem);
	min-height: 100svh;
	padding: 2.5rem 1.5rem 2rem 1.5rem;

	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 2rem;
`;

export const LogoImage = styled.img`
	width: min(25rem, 80%);
`;

export const CoursesContainer = styled.div`
	width: 100%;

	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 0.5rem;
`;

export const CourseElement = styled(Link)`
	width: 100%;
	padding: 1rem 1.5rem;
	border-radius: 0.5rem;
	background: ${(props) => props.theme.secondary};
	border: 1px solid ${(props) => props.theme.text}33;
	overflow: hidden;
	user-select: none;
	cursor: pointer;

	color: ${(props) => props.theme.text};
	text-decoration: none;

	display: flex;
	flex-direction: row;
	align-items: center;
	justify-content: space-between;
	flex-wrap: wrap;
	gap: 1rem;

	.course-name {
		text-align: center;
	}

	.course-data {
		flex-grow: 1;
		font-size: 0.8rem;

		display: flex;
		flex-direction: column;
		align-items: flex-end;
	}

	transition: all 0.3s ease-out;

	:hover {
		background: ${(props) => props.theme.primary};
		color: ${(props) => props.theme.primaryText};
	}
`;
