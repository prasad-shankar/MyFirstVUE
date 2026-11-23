import { createRouter, createWebHistory } from "vue-router";

import HomeView from "../views/HomeView.vue";
import AboutView from "../views/AboutView.vue";
import EmployeeForm from "../views/EmployeeForm.vue";
import EmployeesView from "../views/EmployeesView.vue";
import EmployeeDetails from "../views/EmployeeDetails.vue";

const routes = [
  {
    path: "/",
    name: "Home",
    component: HomeView,
  },
  {
    path: "/about",
    name: "About",
    component: AboutView,
  },
  {
    path: "/employee-form",
    name: "EmployeeForm",
    component: EmployeeForm,
  },
  {
    path: "/employees",
    name: "Employees",
    component: EmployeesView,
  },
  {
    path: "/employee/:id",
    name: "EmployeeDetails",
    component: EmployeeDetails,
    props: true,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;