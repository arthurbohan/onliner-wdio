export const config = {
    runner: 'local',
    specs: [
        './test/features/**/*.feature'
    ],
    maxInstances: 5,
    capabilities: [{
        browserName: 'chrome',
        'goog:chromeOptions': {
            args: [
                // '--headless',
                '--window-size=1920,1080'
            ]
        }
    }],
    waitforTimeout: 10000,
    framework: 'cucumber',
    reporters: [
        'spec',
        ['cucumberjs-json', { jsonFolder: './reports/json/' }]
    ],
    cucumberOpts: {
        require: ['./test/features/step-definitions/*.js'],
        timeout: 60000
    }
}
