import { Link } from "react-router-dom";
import styled from "styled-components";

export const Screen = styled.main`
	width: 100%;
	min-height: 100dvh;

	display: flex;
	flex-direction: column;
	align-items: center;
`;

export const Header = styled.div`
	width: 100%;
	padding: 2rem 1rem;
	background-color: ${(props) => props.theme.background2};
	text-align: center;

	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 0.5rem;

	.title {
		width: 100%;
		display: flex;
		flex-wrap: nowrap;
		align-items: flex-start;
		gap: 1rem;

		h1 {
			display: inline;
			font-size: 1.25rem;
			font-weight: bold;
			flex: 0 0 calc(100% - 5rem);
		}
	}

	.info {
		span {
			white-space: nowrap;
			display: inline-block;
			.icon {
				transition: transform 0.5s;
				transform: rotate(0deg) translateY(15%);
				:hover {
					transform: rotate(360deg) translateY(10%);
				}
			}
		}

		display: flex;
		flex-direction: row;
		justify-content: center;
		flex-wrap: wrap;
		column-gap: 1.5rem;
		row-gap: 0.5rem;
	}
`;

export const BackLink = styled(Link)`
	width: 1.5rem;
	font-size: 1rem;
	color: ${(props) => props.theme.text};
	text-decoration: none;
	text-align: right;
`;

export const CurriculumContainer = styled.div`
	max-width: 100%;
	flex-grow: 1;
	padding: 1rem 0;

	display: flex;
`;

export const ActionsBarContainer = styled.div`
	padding: 1rem;
	padding-top: 0;
`;
