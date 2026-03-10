import React from 'react'
import Section from './components/Section'
import Navbar from './components/Navbar'
import Section1 from './components/Section1'
import Section2 from './components/Section2'
import Sectiondiv2 from './components/Sectiondiv2'
import Section3 from './components/Section3'
import Section4 from './components/Section4'
import Sectiondiv3 from './components/Sectiondiv3'
import image from "../src/assets/Слой 2.svg"
import image1 from "../src/assets/unsplash_Xp9hn1HzzDk.png"
import image2 from "../src/assets/unsplash_zbD8iz5ZJk4.svg"
import image3 from "../src/assets/unsplash_2yNMsw-A2eI.jpg"
import image4 from "../src/assets/unsplash_2yNMsw-A2eI (1).jpg"
import image5 from "../src/assets/unsplash_2yNMsw-A2eI (2).jpg"
import image6 from "../src/assets/Group 1531.png"
const App = () => {
  let data = [
    {
      id: 1,
      img: image1,
      name: "Латофлекс",
      about: "Шпон березовый лущеный, ГОСТ 99-96В Смола марки КФМТ - 15, класс эмиссии Е0",
      button: "Подробнее о товаре"
    },
    {
      id: 2,
      img: image1,
      name: "Латофлекс",
      about: "Шпон березовый лущеный, ГОСТ 99-96В Смола марки КФМТ - 15, класс эмиссии Е0",
      button: "Подробнее о товаре"
    },
    {
      id: 3,
      img: image1,
      name: "Латофлекс",
      about: "Шпон березовый лущеный, ГОСТ 99-96В Смола марки КФМТ - 15, класс эмиссии Е0",
      button: "Подробнее о товаре"
    },
    {
      id: 4,
      img: image1,
      name: "Латофлекс",
      about: "Шпон березовый лущеный, ГОСТ 99-96В Смола марки КФМТ - 15, класс эмиссии Е0",
      button: "Подробнее о товаре"
    },
    {
      id: 5,
      img: image1,
      name: "Латофлекс",
      about: "Шпон березовый лущеный, ГОСТ 99-96В Смола марки КФМТ - 15, класс эмиссии Е0",
      button: "Подробнее о товаре"
    },
    {
      id: 6,
      img: image1,
      name: "Латофлекс",
      about: "Шпон березовый лущеный, ГОСТ 99-96В Смола марки КФМТ - 15, класс эмиссии Е0",
      button: "Подробнее о товаре"
    },
    {
      id: 7,
      img: image1,
      name: "Латофлекс",
      about: "Шпон березовый лущеный, ГОСТ 99-96В Смола марки КФМТ - 15, класс эмиссии Е0",
      button: "Подробнее о товаре"
    },
    {
      id: 8,
      img: image1,
      name: "Латофлекс",
      about: "Шпон березовый лущеный, ГОСТ 99-96В Смола марки КФМТ - 15, класс эмиссии Е0",
      button: "Подробнее о товаре"
    },

  ]
  let data1 = [
    {
      id:1,
      name: "Производство",
      about: "Оборудование предприятия поставляетсяот мировых лидеров в сфере деревообработкии обеспечивает стабильный выпуск продукции.",
      text: "Поставки осуществляются по России и в 14 стран мира. Строгий контроль на каждом этапе производства помогает поддерживать качество продукции.",
      img4: image2,
      img1: image3,
      img2: image4,
      img3: image5
    },
    {
      id:2,
      name: "Производство",
      about: "Оборудование предприятия поставляетсяот мировых лидеров в сфере деревообработкии обеспечивает стабильный выпуск продукции.",
      text: "Поставки осуществляются по России и в 14 стран мира. Строгий контроль на каждом этапе производства помогает поддерживать качество продукции.",
      img4: image2,
      img1: image3,
      img2: image4,
      img3: image5
    },
    {
      id:3,
      name: "Производство",
      about: "Оборудование предприятия поставляетсяот мировых лидеров в сфере деревообработкии обеспечивает стабильный выпуск продукции.",
      text: "Поставки осуществляются по России и в 14 стран мира. Строгий контроль на каждом этапе производства помогает поддерживать качество продукции.",
      img4: image2,
      img1: image3,
      img2: image4,
      img3: image5
    }
  ]
  return (
    <>
      <Section>
        <Navbar
          img={image}
          name="Продукция"
          text="Поставщикам"
          about="Вакансии"
          neww="Новости"
          kontact="контакты"
          number="+7 (342) 250-08-88"
          phone="info@grdok.ru."
          langues="RU"
        />
        <Section1
          name="Группа компаний Гремячинский ДОК"
          about="Современное предприятие по производству гнуто-клееных изделий (латофлекс), фанеры, топливных брикетов RUF, березового угля, пиломатериалов"
          button="Связаться с нами"
        />
      </Section>
      <Section2
        name="Продукция завода"
        about="Ниже представлен список нашей продукции. Получить дополнительную информацию, а также оставить заявку можно по контактам коммерческой службы.">
        {data.map((e, i) => {
          return (
            <Sectiondiv2
              key={i}
              img={e.img}
              name={e.name}
              about={e.about}
              button={e.button}
            />
          )
        })}
      </Section2>
      <Section3
        name="основная деятельность"
      >
        {data1.map((e, i) => {
          return (
            <Sectiondiv3
              key={i}
              name={e.name}
              about={e.about}
              text={e.text}
              img={e.img4}
              img1={e.img1}
              img2={e.img2}
              img3={e.img3}
            />
          )
        })}
      </Section3>
      <Section4 img={image6} />
    </>
  )
}

export default App
