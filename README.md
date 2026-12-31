# Kuntur Trade

Kuntur Trade is a free, open-source toolkit for importers, entrepreneurs and students. Its first calculator compares two ocean freight quotes for the same shipment.

## Try the calculator

1. Download the project, unzip it and open `index.html` in your browser. Enable JavaScript for live calculations.
2. Enter the shipment volume in cubic meters and gross weight in kilograms.
3. For each quote, enter the price in US dollars per revenue ton (RT) and the kilograms per RT specified by that carrier.
4. Compare the two totals. Select **Reset example** to restore the original figures.

The calculator runs offline. It does not send your inputs to a server or store them in a database. You can use it without an account, API key or software installation.

## Why a lower rate can cost more

The example uses fictional rates for a shipment from Shenzhen to Guayaquil. Quote A costs $80 per RT and allows 500 kg per RT. Quote B costs $100 per RT and allows 1,000 kg per RT.

For a shipment of **1 m³ and 750 kg**, the volume counts as 1 RT for both quotes. The weight counts as 1.5 RT for A and 0.75 RT for B. Each quote uses the higher of its two quantities.

| Quote | RT by volume | RT by weight | Billable RT | Rate | Freight |
| --- | ---: | ---: | ---: | ---: | ---: |
| A | 1 | 1.5 | 1.5 | $80 | $120 |
| B | 1 | 0.75 | 1 | $100 | $100 |

**Quote B saves $20.** Try changing just the weight to 500 kg. Quote A now costs $80 and B still costs $100. At 625 kg, each costs $100.

## Calculation and limits

The calculator assumes that 1 m³ equals 1 RT. Each quote can use a different weight allowance.

```text
RT by weight = gross weight in kg / kg per RT
Billable RT  = max(volume in m³, RT by weight)
Freight      = billable RT × price per RT
```

Enter numbers without thousands separators. For example, enter `1000` for one thousand. For decimals, you can use `2.6` or `2,6`. The calculator flags ambiguous entries such as `1,000`. Use `1.000` for one with three decimal places. Prices accept up to two decimal places, including a zero rate. Other inputs must be positive and accept up to four decimal places.

The calculator keeps fractional RT and rounds each total to cents before comparing. It excludes minimum charges, carrier rounding rules, local fees, insurance, duties and taxes. Check the actual terms of both quotes before booking. A zero base rate can still leave other charges to pay.

## Learn from the code

Expand **How the math and code work** to see the function that selects the higher quantity. A function is a reusable calculation. Here, it takes three numbers and returns a single result.

```js
function billableRT(volume, weight, kgPerRT) {
  const byWeight = weight / kgPerRT;
  return Math.max(volume, byWeight);
}
```

To experiment, make a copy of `index.html`. In the script named `freight-math`, change the return line to `return Math.max(1, volume, byWeight);`. This adds a minimum charge of 1 RT. Save the copy and reload it. With the sample rates, try 0.4 m³ and 100 kg. The totals change from $32 and $40 to $80 and $100.

## Run the tests

If you have Node.js 20 or later, open a terminal in the project folder and run

```sh
node pruebas.mjs
```

The tests use the calculation functions from the page. No package installation is needed. They cover weight and volume pricing, a tie, fractional RT, a zero rate and rounding to cents.

## Contribute

[Open an issue](https://github.com/HugoMoreiraTol/Kuntur-Trade/issues) with example values, the result you expected and what you saw. Use fictional figures and leave out confidential quotes, contracts and contact details. For a code change, include a test that demonstrates the behavior.

## License

Kuntur Trade uses the [MIT License](https://github.com/HugoMoreiraTol/Kuntur-Trade/blob/main/LICENSE).
