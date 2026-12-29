class CustomReporter {
    // Announces when Playwright begins running the test suite.
    onBegin(config, suite) {
        console.log("Test execution started");
    }

    // Prints each completed test's title and result status.
    onTestEnd(test, result) {
        console.log(`${test.title}: ${result.status}`);
    }

    // Announces when Playwright has finished running the test suite.
    onEnd(result) {
        console.log("Test execution completed");
    }
}

module.exports = CustomReporter;