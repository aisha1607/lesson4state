import React, { useState } from "react";
import scss from "./Home.module.scss";
const Home = () => {
  const [count, setCount] = useState(0);
  return (
    // <div>
    <div className={scss.container}>
      {/* <h1>fghnjk</h1> */}
      <div className={scss.korzina}>
        <div className={scss.korzina1}>
          <div className={scss.korzina2}>
            <h1>Корзина</h1>
            <h4>3 товара</h4>
            <div className={scss.img}>
              <div className={scss.img1}>
                <img
                  src="https://fito.by/wp-content/uploads/2024/10/192c36be37b_14112.01.jpg"
                  alt=""
                />
              </div>
              <div className={scss.main}>
                <h4>Хлорофил жидкий пищевой питьевой 500мл-30 порц</h4>
                <h5>500мл</h5>
                <h6>2 января</h6>
              </div>
              <div className={scss.img3}>
                <button onClick={() => setCount(count + 1)}>+</button>
                <h2>count:{count}</h2>
                <button onClick={() => setCount(count > 0 ? count - 1 : 0)}>
                  -
                </button>
              </div>
              <div className={scss.img4}>
                <h4>{count * 500} сом</h4>
                <h5>8808 сом</h5>
              </div>
            </div>
          </div>
          <div className={scss.sposob}>
            <h2>Способ доставки</h2>
            <h3>Выбрать адрес доставки</h3>
          </div>
          <div className={scss.sposob1}>
            <div className={scss.sposob2}>
              <h2>Способ доставки</h2>
              <div className={scss.sposob4}>
                <h3>
                  Войти или зарегистрироваться, чтобы выбрать способ <br />
                  оплаты
                </h3>
              </div>
            </div>
            <div className={scss.sposob3}>
              <h2>Мои данные</h2>
              <h3>Войти или зарегистрироваться,чтобы оформить заказ</h3>
            </div>
          </div>
          {/* </div> */}
        </div>

        <div className={scss.korzina4}>
          <h1>Выбрать адрес доставки</h1>
          <div className={scss.textt}>
            <h4>Товары, {count} шт </h4>
            <h4>{count * 1200} сом</h4>
          </div>
          <div className={scss.textt1}>
            <h4>Моя скидка</h4>
            <h4>{(count * 1200) / 2}сом</h4>
          </div>
          <div className={scss.textt2}>
            <h2>Итоги</h2>
            <h2>{(count * 1200) / 2} сом</h2>
          </div>
          <button>Заказать</button>
          {/* <br />
          <input type="chekbox" /> */}
        </div>
      </div>
    </div>
    // </div>
  );
};

export default Home;
