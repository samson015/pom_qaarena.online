import { test } from '@playwright/test';
import { SchoolManagementPage } from '../pages/schoolManagement.page';
import { studentData } from '../test-data/student.data';

test('School Management - Enroll Student', async ({ page }) => {
  const schoolPage = new SchoolManagementPage(page);

  await schoolPage.gotoArena();
  await schoolPage.clickSchoolManagement();

  await schoolPage.expectHeadingVisible();
  await schoolPage.expectEnrollStudentButtonVisible();
  await schoolPage.expectStudentsButtonVisible();
  await schoolPage.expectCoursesButtonVisible();

  await schoolPage.clickEnrollStudent();

  await schoolPage.fillFirstName(studentData.firstName);
  await schoolPage.fillLastName(studentData.lastName);
  await schoolPage.fillEmail(studentData.email);
  await schoolPage.fillPhoneNumber(studentData.phoneNumber);
  await schoolPage.fillDateOfBirth(studentData.dateOfBirth);
  await schoolPage.selectCourse(studentData.course);
  await schoolPage.fillEmergencyContact(studentData.emergencyContact);

  await schoolPage.submitEnrollment();
});
