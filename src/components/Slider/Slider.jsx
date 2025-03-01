import React from 'react'
import Carousel from 'react-multi-carousel'
import SliderItem from '../SliderItem/SliderItem'
import styles from "./Baner.module.css";
import { ArrowLeft, ArrowRight } from '@mui/icons-material';

export default function Slider() {
    const CustomDot = ({ onMove, index, onClick, active }) => {
        return (
          <li
            className={active ? "bg-[var(--color-white)] mr-1 ml-1 mb-1 rounded-full w-5 h-2 bg-[rgba(255,255,255,.3)]" : "inactive mr-1 ml-1 mb-1 rounded-full w-2 h-2 bg-[rgba(255,255,255,.3)]"}
            onClick={() => onClick()}
          >
          </li>
        );
      };
    const responsive = {
        desktop: {
          breakpoint: {
            max: 3000,
            min: 1024,
          },
          items: 1,
          partialVisibilityGutter: 10,
        },
        mobile: {
          breakpoint: {
            max: 464,
            min: 0,
          },
          items: 1,
          partialVisibilityGutter: 0,
        },
        tablet: {
          breakpoint: {
            max: 1024,
            min: 464,
          },
          items: 1,
          partialVisibilityGutter: 10,
        },
      };
  return (
    <Carousel
    customDot={<CustomDot/>}
    partialVisbile={true}
        responsive={responsive}
        autoPlay={false}
        rewind={false}
        rewindWithAnimation={true}
        shouldResetAutoplay
        customLeftArrow={
          <ArrowLeft
            fontSize="large"
            sx={{
              fill: (theme) => theme.palette.text.primary,
              position: "absolute",
              top: "64",
              left: 0,
            }}
          />
        }
        customRightArrow={
          <ArrowRight
            fontSize="large"
            sx={{
              fill: (theme) => theme.palette.text.primary,
              position: "absolute",
              top: "64",
              right: 0,
            }}
          />
        }
        slidesToSlide={1}
        swipeable={true}
        additionalTransfrom={0}
        arrows={false}
        autoPlaySpeed={3000}
        className={styles.containerTicket}
        dotListClass={styles.dotList}
        draggable={true}
        focusOnSelect={false}
        infinite={false}
        itemClass={styles.item}
        keyBoardControl
        minimumTouchDrag={80}
        // centerMode={true}
        pauseOnHover
        renderArrowsWhenDisabled={false}
        renderButtonGroupOutside={true}
        renderDotsOutside={true}
        showDots={true}
      >
        
        <SliderItem/>
        <SliderItem/>
        <SliderItem/>
      </Carousel>
  )
}
