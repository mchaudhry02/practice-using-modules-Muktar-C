const yargs = require('yargs');
const chalk = require('chalk');

// Configure yargs to parse command-line arguments
const argv = yargs
  .option('city', {
    alias: 'c',
    type: 'string',
    description: 'Name of the city to get weather for',
    demandOption: true // Makes the city argument required
  })
  .help()
  .alias('help', 'h')
  .argv;

// Simulated weather database
// In a real app, this would be an API call
const weatherDatabase = {
  'new york': {
    temperature: 72,
    condition: 'Partly Cloudy',
    humidity: 65,
    windSpeed: 12
  },
  'los angeles': {
    temperature: 85,
    condition: 'Sunny',
    humidity: 45,
    windSpeed: 8
  },
  'chicago': {
    temperature: 58,
    condition: 'Windy',
    humidity: 70,
    windSpeed: 22
  },
  'miami': {
    temperature: 88,
    condition: 'Hot and Humid',
    humidity: 80,
    windSpeed: 10
  },
  'seattle': {
    temperature: 62,
    condition: 'Rainy',
    humidity: 85,
    windSpeed: 15
  },
  'default': {
    temperature: 70,
    condition: 'Pleasant',
    humidity: 60,
    windSpeed: 10
  }
};

/**
 * Simulates fetching weather data for a city
 * @param {string} city - Name of the city
 * @returns {object} Weather data object
 */
function getWeatherData(city) {
  const normalizedCity = city.toLowerCase();
  return weatherDatabase[normalizedCity] || weatherDatabase['default'];
}

/**
 * Displays formatted weather information
 * @param {string} city - Name of the city
 * @param {object} data - Weather data
 */
function displayWeather(city, data) {
  console.log('\n' + chalk.blue.bold('='.repeat(50)));
  console.log(chalk.yellow.bold(`  Weather Report for ${city}`));
  console.log(chalk.blue.bold('='.repeat(50)));
  console.log('');
  console.log(chalk.green('🌡️  Temperature: ') + chalk.white.bold(`${data.temperature}°F`));
  console.log(chalk.cyan('☁️  Condition: ') + chalk.white.bold(data.condition));
  console.log(chalk.magenta('💧 Humidity: ') + chalk.white.bold(`${data.humidity}%`));
  console.log(chalk.blue('💨 Wind Speed: ') + chalk.white.bold(`${data.windSpeed} mph`));
  console.log('');
  console.log(chalk.blue.bold('='.repeat(50)) + '\n');
}

// Main execution
try {
  const city = argv.city;
  const weatherData = getWeatherData(city);
  displayWeather(city, weatherData);
  
  // Success message
  console.log(chalk.green('✓ Weather data retrieved successfully!\n'));
} catch (error) {
  console.error(chalk.red.bold('Error: ') + error.message);
  process.exit(1);
}