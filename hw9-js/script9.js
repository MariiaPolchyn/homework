let coursesArray = [
    {
        title: 'JavaScript Complex',
        monthDuration: 5,
        hourDuration: 909,
        modules: ['html', 'css', 'js', 'mysql', 'mongodb', 'react', 'angular', 'aws', 'docker', 'git', 'node.js']
    },
    {
        title: 'Java Complex',
        monthDuration: 6,
        hourDuration: 909,
        modules: ['html',
            'css',
            'js',
            'mysql',
            'mongodb',
            'angular',
            'aws',
            'docker',
            'git',
            'java core',
            'java advanced']
    },
    {
        title: 'Python Complex',
        monthDuration: 6,
        hourDuration: 909,
        modules: ['html',
            'css',
            'js',
            'mysql',
            'mongodb',
            'angular',
            'aws',
            'docker',
            'python core',
            'python advanced']
    },
    {
        title: 'QA Complex',
        monthDuration: 4,
        hourDuration: 909,
        modules: ['html', 'css', 'js', 'mysql', 'mongodb', 'git', 'QA/QC']
    },
    {
        title: 'FullStack',
        monthDuration: 7,
        hourDuration: 909,
        modules: ['html',
            'css',
            'js',
            'mysql',
            'mongodb',
            'react',
            'angular',
            'aws',
            'docker',
            'git',
            'node.js',
            'python',
            'java']
    },
    {
        title: 'Frontend',
        monthDuration: 4,
        hourDuration: 909,
        modules: ['html', 'css', 'js', 'mysql', 'mongodb', 'react', 'angular', 'aws', 'docker', 'git', 'sass']
    }
];
let divMain = document.createElement('div');
divMain.classList.add('wrapper');
document.body.appendChild(divMain);
let divArrayFirstElement = document.createElement('div');
divArrayFirstElement.classList.add('wrap');
divMain.appendChild(divArrayFirstElement);
let titleDiv = document.createElement('div');
titleDiv.classList.add('title');
titleDiv.innerText = coursesArray[0].title;
let divDurations = document.createElement('div');
divDurations.classList.add('durations');
let firstDuration = document.createElement('div');
firstDuration.classList.add('month-duration');
firstDuration.innerText = coursesArray[0].monthDuration;
let secondDuration = document.createElement('div');
secondDuration.classList.add('hour-duration');
secondDuration.innerText = coursesArray[0].hourDuration;
divDurations.append(firstDuration, secondDuration);
let modulesList = document.createElement('ul');
modulesList.classList.add('modules-list');
for (const moduleItem of coursesArray[0].modules) {
    let liListModule = document.createElement('li');
    liListModule.classList.add('li-list');
    liListModule.innerText = moduleItem;
    modulesList.appendChild(liListModule);
}
divArrayFirstElement.append(titleDiv, divDurations, modulesList);

for (let i = 1; i < coursesArray.length; i++) {
    const course = coursesArray[i];
    let coursesWrapper = document.createElement('div');
    coursesWrapper.classList.add('wrap');
    let otherTitleDiv = document.createElement('div');
    otherTitleDiv.classList.add('title');
    otherTitleDiv.innerText = course.title;
    let otherDurations = document.createElement('div');
    otherDurations.classList.add('durations');
    let otherFirstDuration = document.createElement('div');
    otherFirstDuration.classList.add('month-duration');
    otherFirstDuration.innerText = course.monthDuration;
    let otherSecondDuration = document.createElement('div');
    otherSecondDuration.classList.add('hour-duration');
    otherSecondDuration.innerText = course.hourDuration;
    otherDurations.append(otherFirstDuration, otherSecondDuration);
    let otherModulesLists = document.createElement('ul');
    otherModulesLists.classList.add('modules-list');
    for (const moduleItem of course.modules) {
        let liListModule = document.createElement('li');
        liListModule.classList.add('li-list');
        liListModule.innerText = moduleItem;
        otherModulesLists.appendChild(liListModule);
    }
    coursesWrapper.append(otherTitleDiv, otherDurations, otherModulesLists);
    divMain.appendChild(coursesWrapper);
}


