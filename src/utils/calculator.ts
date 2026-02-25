export interface CalculatorInputs {
    city: keyof typeof TARIFF_MAP;
    monthlyBill: number;
    propertyType: 'residential' | 'commercial';
}

export const TARIFF_MAP = {
    Mumbai: 8.5,
    Delhi: 7.5,
    Bangalore: 8,
    Hyderabad: 7,
    Chennai: 6.5,
    Pune: 8,
    Ahmedabad: 6.8,
    Jaipur: 6.5,
};

export const calculateSolarValues = (inputs: CalculatorInputs) => {
    const tariff = TARIFF_MAP[inputs.city] || 7;
    const units = inputs.monthlyBill / tariff;
    const systemSize = units / 120;

    const costPerKw = inputs.propertyType === 'residential' ? 55000 : 48000;
    const grossCost = systemSize * costPerKw;

    let subsidy = 0;
    if (inputs.propertyType === 'residential') {
        if (systemSize <= 1) subsidy = 30000;
        else if (systemSize <= 2) subsidy = 60000;
        else subsidy = 78000;
    }

    const netCost = grossCost - subsidy;
    const annualSavings = inputs.monthlyBill * 12;
    const total25YearSavings = annualSavings * 25;
    const payback = netCost / annualSavings;
    const co2Offset = systemSize * 1.5 * 25;

    return {
        units,
        systemSize,
        grossCost,
        subsidy,
        netCost,
        annualSavings,
        total25YearSavings,
        payback,
        co2Offset,
    };
};
