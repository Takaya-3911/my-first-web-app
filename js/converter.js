// ここからコードを書いてください
export function setupConverter() {
  const converterForm = document.querySelector(".converter-form");
  const input = document.querySelector(".converter-input");
  const convertFrom = document.querySelector(".converter-from");
  const converterTo = document.querySelector(".converter-to");
  const result = document.querySelector(".converter-result");

  const lengthUnit = [
    { name: "meter", base: 1 },
    { name: "kilometer", base: 1000 },
    { name: "centimeter", base: 0.01 },
    { name: "millimeter", base: 0.001 },
    { name: "inch", base: 0.0254 },
    { name: "foot", base: 0.3048 },
    { name: "yard", base: 0.9144 },
    { name: "mile", base: 1609.344 },
  ];

  for (let i = 0; i < lengthUnit.length; i++) {
    const option = document.createElement("option");
    option.value = lengthUnit[i].base;
    option.textContent = lengthUnit[i].name;

    switch (lengthUnit[i].name) {
      case "meter":
        converterTo.appendChild(option);
        // 2つ目はクローンして別ノードにする
        convertFrom.appendChild(option.cloneNode(true));
        // 初期選択はセレクト側に対して .value を設定するのが楽
        converterTo.value = lengthUnit[i].base;
        break;

      case "kilometer":
        convertFrom.appendChild(option);
        converterTo.appendChild(option.cloneNode(true));
        convertFrom.value = lengthUnit[i].base;
        break;

      default:
        convertFrom.appendChild(option);
        converterTo.appendChild(option.cloneNode(true));
        break;
    }
  }
  function convert() {
    let number = parseFloat(input.value);
    if (isNaN(number)) {
      result.textContent = "Please enter a valid number";
      return;
    }
    const fromBase = convertFrom.options[convertFrom.selectedIndex];
    const toBase = converterTo.options[converterTo.selectedIndex];
    const resultNumber = (number * fromBase.value) / toBase.value;
    result.textContent = `${number} ${
      fromBase.textContent
    } = ${resultNumber.toFixed(3)} ${toBase.textContent}`;
  }
  converterForm.addEventListener("input", convert);
}
