import { expect } from '@playwright/test';

export class SchoolManagementPage {
  constructor(page) {
    this.page = page;
  }

  async gotoArena() {
    await this.page.goto('https://qaarena.online/arena');
  }

  async clickSchoolManagement() {
    await this.page
      .getByRole('link', { name: 'School Management Automate' })
      .click();
  }

  async expectHeadingVisible() {
    await expect(
      this.page.getByRole('heading', { name: 'EduTrack - School Management' })
    ).toBeVisible();
  }

  async expectEnrollStudentButtonVisible() {
  await expect(
    this.page.getByRole('button', { name: 'Enroll Student' })
  ).toBeVisible();
}

  async expectStudentsButtonVisible() {
  await expect(
    this.page.getByRole('button', { name: 'Students' })
  ).toBeVisible();
}

  async expectCoursesButtonVisible() {
  await expect(
    this.page.getByRole('button', { name: 'Courses' })
  ).toBeVisible();
}

 async clickEnrollStudent() {
  await this.page
    .getByRole('button', { name: 'Enroll Student' })
    .click();
}
 
 async fillFirstName(firstName) {
  await this.page
    .getByRole('textbox', { name: 'First Name' })
    .fill(firstName);
}

 async fillLastName(lastName) {
  await this.page
    .getByRole('textbox', { name: 'Last Name' })
    .fill(lastName);
}
 
 async fillEmail(email) {
  await this.page
    .getByRole('textbox', { name: 'Email Address' })
    .fill(email);
}

 async fillPhoneNumber(phoneNumber) {
  await this.page
    .getByRole('textbox', { name: 'Phone Number' })
    .fill(phoneNumber);
}

 async fillDateOfBirth(date) {
  await this.page
    .getByRole('textbox', { name: 'Date of Birth' })
    .fill(date);
}

 async selectCourse(courseName) {
  await this.page
    .getByLabel('Select Course')
    .selectOption(courseName);
}

 async fillEmergencyContact(contact) {
  await this.page
    .getByRole('textbox', { name: 'Emergency Contact' })
    .fill(contact);
}

 async submitEnrollment() {
  await this.page
    .getByRole('main')
    .getByRole('button', { name: 'Enroll Student' })
    .click();
}


}
